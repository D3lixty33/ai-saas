# SaaS Idea Generator — React

A single-page React app that generates specific SaaS and MVP ideas for freelancers and solo founders. Built with **React (Vite) + Express + Anthropic's Claude API**.

```
saas-idea-react/
├── client/           # React + Vite + Tailwind frontend
│   ├── src/
│   │   ├── App.jsx       # Main component
│   │   ├── main.jsx      # Entry point
│   │   ├── markdown.js   # Tiny markdown → HTML renderer
│   │   └── index.css     # Tailwind imports
│   ├── index.html
│   ├── vite.config.js    # Proxies /api to Express in dev
│   ├── tailwind.config.js
│   └── package.json
├── server/           # Express backend
│   ├── index.js          # /api/generate endpoint
│   ├── .env.example
│   └── package.json
└── package.json      # Root: concurrently runs both
```

## Setup

### 1. Requirements
- **Node.js 18+**
- An **Anthropic API key** — https://console.anthropic.com/

### 2. Install everything

From the project root:

```bash
npm run install:all
```

This installs root devDeps, server deps, and client deps.

### 3. Add your API key

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

```
ANTHROPIC_API_KEY=sk-ant-...
```

### 4. Run in development

```bash
npm run dev
```

This starts both:
- Express API on **http://localhost:3000**
- Vite dev server on **http://localhost:5173** ← open this

Vite proxies `/api/*` to Express automatically, so the React app just calls `fetch("/api/generate")`.

### 5. Production build (single port)

```bash
npm run build    # builds client to client/dist
npm start        # Express serves client/dist + /api on port 3000
```

Open http://localhost:3000.

## How it works

- React app collects the user's prompt and POSTs it to `/api/generate`
- Express calls Claude with a fixed system prompt focused on SaaS/MVP ideas
- Response comes back as markdown, rendered inline by a tiny custom renderer (no extra deps)
- Per-IP counter (in-memory, resets on restart) caps usage at 10 requests

## Features

- Clean, mobile-friendly UI with Tailwind
- Loading skeleton, error banner, copy-to-clipboard
- `Cmd/Ctrl + Enter` to submit from the textarea
- Example prompt chips for quick starts
- API key stays server-side

## Customizing

- **System prompt** — `SYSTEM_PROMPT` in `server/index.js`
- **Model** — change `model` in `server/index.js` (e.g. `claude-opus-4-5` for best quality, `claude-haiku-4-5-20251001` for speed)
- **Usage limit** — `USAGE_LIMIT` in `server/index.js`. For production, replace the `Map` with Redis
- **Swap to OpenAI** — replace the SDK call in `server/index.js`; the React client is unchanged
