# Anna-Mariia Irshak — Personal Site

A professional portfolio site built with Next.js (App Router), TypeScript and Tailwind CSS, with a Personal Info ChatBot powered by OpenRouter.

## Environment variables

Copy `.env.example` to `.env` and set the values:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `OPENROUTER_API_KEY` | OpenRouter API key used by the chatbot. Read on the server only. |
| `OPENROUTER_MODEL` | OpenRouter model ID used by the chatbot, e.g. `google/gemma-4-26b-a4b-it:free`. |

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```
