"use client";

import { useCallback, useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { profile } from "@/data/profile";

type Message = { id: string; role: "user" | "assistant"; content: string; error?: boolean };

const firstName = profile.name.split(" ")[0];

const suggestions = [
  "What is her tech stack?",
  "Tell me about her experience with AI and LLMs",
  "Is she open to relocation?",
  "What backend work has she done?",
];

const welcome: Message = {
  id: "welcome",
  role: "assistant",
  content: `Hi! I can answer questions about ${firstName}'s experience, skills and background. What would you like to know?`,
};

let idCounter = 0;
const newId = () => `m${Date.now().toString(36)}${(idCounter++).toString(36)}`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);

  const panelId = useId();
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const close = useCallback(() => {
    abortRef.current?.abort();
    setOpen(false);
    launcherRef.current?.focus();
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, pending]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string, base: Message[] = messages) {
    const content = text.trim();
    if (!content || pending) return;

    const userMessage: Message = { id: newId(), role: "user", content };
    const history = [...base, userMessage];
    const assistantId = newId();

    setMessages(history);
    setInput("");
    setPending(true);

    const controller = new AbortController();
    abortRef.current = controller;

    const update = (patch: Partial<Message>) =>
      setMessages((prev) => {
        const exists = prev.some((m) => m.id === assistantId);
        if (!exists) return [...prev, { id: assistantId, role: "assistant", content: "", ...patch }];
        return prev.map((m) => (m.id === assistantId ? { ...m, ...patch } : m));
      });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history
            .filter((m) => m.id !== "welcome" && !m.error)
            .map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        update({
          content: data?.error ?? "Something went wrong. Please try again.",
          error: true,
        });
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        update({ content: answer });
      }
      answer += decoder.decode();

      if (!answer.trim()) {
        update({ content: "I couldn't generate an answer. Please try rephrasing.", error: true });
      } else {
        update({ content: answer.trim() });
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        update({ content: "Connection problem. Please try again.", error: true });
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setPending(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(input);
    }
  }

  const lastUserText = [...messages].reverse().find((m) => m.role === "user")?.content;
  const waitingForFirstToken = pending && messages[messages.length - 1]?.role === "user";
  const showSuggestions = messages.length === 1 && !pending;

  return (
    <>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={`${panelId}-title`}
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="fixed inset-x-3 bottom-22 z-50 flex h-[min(600px,calc(100dvh-7rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl shadow-ink/15 motion-safe:animate-[chat-in_180ms_ease-out] sm:inset-x-auto sm:right-6 sm:w-[390px]"
        >
          <header className="flex items-center gap-3 border-b border-line bg-accent px-4 py-3.5 text-white">
            <span
              aria-hidden
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-semibold"
            >
              AI
            </span>
            <div className="min-w-0 flex-1">
              <h2 id={`${panelId}-title`} className="text-[15px] font-semibold leading-tight">
                Personal Info ChatBot
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
                Ask about {firstName}&apos;s experience
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <CloseIcon />
            </button>
          </header>

          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-busy={pending}
            className="flex-1 space-y-3 overflow-y-auto bg-paper px-4 py-4"
          >
            {messages.map((m) => (
              <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-accent px-3.5 py-2.5 text-[14px] leading-relaxed text-white"
                      : `max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-bl-md border px-3.5 py-2.5 text-[14px] leading-relaxed ${
                          m.error ? "border-red-200 bg-red-50 text-red-800" : "border-line bg-white text-ink"
                        }`
                  }
                >
                  <span className="sr-only">{m.role === "user" ? "You: " : "Assistant: "}</span>
                  {m.content}
                  {m.error && lastUserText && !pending && (
                    <button
                      type="button"
                      onClick={() => {
                        const index = messages.findIndex((x) => x.id === m.id);
                        send(lastUserText, messages.slice(0, Math.max(index - 1, 1)));
                      }}
                      className="mt-2 block text-xs font-medium text-red-900 underline underline-offset-2"
                    >
                      Try again
                    </button>
                  )}
                </div>
              </div>
            ))}

            {waitingForFirstToken && (
              <div className="flex justify-start" aria-label="Assistant is typing">
                <div className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-white px-4 py-3.5">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-subtle motion-safe:animate-bounce"
                      style={{ animationDelay: `${i * 150}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {showSuggestions && (
              <ul className="flex flex-wrap gap-2 pt-1" aria-label="Suggested questions">
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-accent/25 bg-white px-3 py-1.5 text-left text-[13px] text-accent transition-colors hover:border-accent hover:bg-accent-soft"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <form onSubmit={onSubmit} className="border-t border-line bg-white p-3">
            <div className="flex items-end gap-2 rounded-xl border border-line bg-paper px-3 py-2 focus-within:border-accent/50">
              <label htmlFor={`${panelId}-input`} className="sr-only">
                Your question
              </label>
              <textarea
                id={`${panelId}-input`}
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={1000}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={`Ask about ${firstName}…`}
                className="max-h-28 min-h-6 flex-1 resize-none bg-transparent py-1 text-[14px] text-ink outline-none placeholder:text-subtle field-sizing-content"
              />
              <button
                type="submit"
                disabled={!input.trim() || pending}
                aria-label="Send message"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-white transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SendIcon />
              </button>
            </div>
            <p className="mt-2 px-1 text-[11px] leading-snug text-subtle">
              AI answers are based on the CV and may contain mistakes. For anything else, email{" "}
              <a href={`mailto:${profile.email}`} className="text-accent underline-offset-2 hover:underline">
                {profile.email}
              </a>
              .
            </p>
          </form>
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? "Close chat" : "Open Personal Info ChatBot"}
        className="fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2.5 rounded-full bg-accent pl-4 pr-5 text-sm font-medium text-white shadow-lg shadow-accent/30 transition-all hover:bg-ink hover:shadow-xl sm:right-6 sm:bottom-6"
      >
        {open ? <CloseIcon /> : <ChatIcon />}
        <span>{open ? "Close" : `Ask about ${firstName}`}</span>
      </button>
    </>
  );
}

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12Z" />
      <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth={2.5} />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}
