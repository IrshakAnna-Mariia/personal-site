import { systemPrompt } from "@/lib/chat-context";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_TOKENS = 600;

const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RETRY_DELAYS_MS = [1200, 3000];

type ChatMessage = { role: "user" | "assistant"; content: string };

// Best-effort, per-instance limit to protect the shared OpenRouter key from abuse.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

function parseMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object" || !("messages" in body)) return null;
  const { messages } = body as { messages: unknown };
  if (!Array.isArray(messages) || messages.length === 0) return null;

  const parsed: ChatMessage[] = [];
  for (const m of messages.slice(-MAX_MESSAGES)) {
    if (
      !m ||
      typeof m !== "object" ||
      (m.role !== "user" && m.role !== "assistant") ||
      typeof m.content !== "string"
    ) {
      return null;
    }
    const content = m.content.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (content) parsed.push({ role: m.role, content });
  }

  if (parsed.length === 0 || parsed[parsed.length - 1].role !== "user") return null;
  return parsed;
}

function errorResponse(status: number, error: string) {
  return Response.json({ error }, { status });
}

async function callOpenRouter(
  apiKey: string,
  model: string,
  messages: ChatMessage[],
  signal: AbortSignal,
) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "X-Title": "Personal Info ChatBot",
      },
      body: JSON.stringify({
        model,
        stream: true,
        max_tokens: MAX_TOKENS,
        temperature: 0.3,
        messages: [{ role: "system", content: systemPrompt }, ...messages],
      }),
      signal,
    });

    const delay = RETRY_DELAYS_MS[attempt];
    if (res.status !== 429 || delay === undefined) return res;
    await res.body?.cancel();
    await new Promise((r) => setTimeout(r, delay));
  }
}

/** Converts OpenRouter's SSE stream into a plain-text stream of answer tokens. */
function toTextStream(upstream: ReadableStream<Uint8Array>): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";

  return upstream.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const raw of lines) {
          const line = raw.trim();
          if (!line.startsWith("data:")) continue;
          const data = line.slice(5).trim();
          if (data === "[DONE]") continue;
          try {
            const json = JSON.parse(data);
            if (json.error) {
              controller.enqueue(
                encoder.encode("\n\nSorry, the response was interrupted. Please try again."),
              );
              continue;
            }
            const token: unknown = json.choices?.[0]?.delta?.content;
            if (typeof token === "string" && token) controller.enqueue(encoder.encode(token));
          } catch {
            // Ignore keep-alive comments and partial lines.
          }
        }
      },
    }),
  );
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL;
  if (!apiKey || !model) return errorResponse(500, "The chat assistant is not configured.");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isRateLimited(ip)) {
    return errorResponse(429, "You've sent a lot of messages. Please wait a few minutes and try again.");
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "Invalid request.");
  }

  const messages = parseMessages(body);
  if (!messages) return errorResponse(400, "Invalid request.");

  let upstream: Response;
  try {
    upstream = await callOpenRouter(apiKey, model, messages, request.signal);
  } catch {
    return errorResponse(502, "The assistant is unreachable right now. Please try again.");
  }

  if (!upstream.ok || !upstream.body) {
    await upstream.body?.cancel();
    if (upstream.status === 429) {
      return errorResponse(
        503,
        "The assistant is busy right now. Please try again in a minute, or email Anna-Mariia directly.",
      );
    }
    return errorResponse(502, "The assistant is unavailable right now. Please try again later.");
  }

  return new Response(toTextStream(upstream.body), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
