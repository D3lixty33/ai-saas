import express from "express";
import cors from "cors";
import Anthropic from "@anthropic-ai/sdk";
import path from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.ANTHROPIC_API_KEY) {
  console.error("\n❌ Missing ANTHROPIC_API_KEY in server/.env\n");
  process.exit(1);
}

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT =
  "You are a helpful assistant that gives specific saas and mvp ideas to freelancers and solo founders based on data and researches. Be concise and structured. For each idea, include: a clear name, the target user, the core problem, a minimal MVP scope (3-5 features), a realistic monetization approach, and why now (market signal or data point). Give 3 ideas unless the user specifies otherwise. Use markdown headings and bullet points.";

// --- Basic per-IP usage limit (in-memory, resets on server restart) ---
const USAGE_LIMIT = 10;
const usage = new Map();

app.use(cors({ origin: true }));
app.use(express.json({ limit: "100kb" }));

// Serve Vite build if it exists (single-port production mode)
const clientDist = path.join(__dirname, "..", "client", "dist");
app.use(express.static(clientDist));

app.post("/api/generate", async (req, res) => {
  const ip = req.ip;
  const count = usage.get(ip) || 0;

  if (count >= USAGE_LIMIT) {
    return res.status(429).json({
      error: `Usage limit reached (${USAGE_LIMIT} requests). Try again later.`,
    });
  }

  const { prompt } = req.body || {};
  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({ error: "Prompt is required." });
  }
  if (prompt.length > 4000) {
    return res.status(400).json({ error: "Prompt too long (max 4000 chars)." });
  }

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    usage.set(ip, count + 1);

    res.json({
      text,
      usage: { used: count + 1, limit: USAGE_LIMIT },
    });
  } catch (err) {
    console.error("API error:", err?.message || err);
    res.status(500).json({ error: "Failed to generate ideas. Please try again." });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`\n✨ API running at http://localhost:${PORT}`);
  console.log(`   Dev: start the Vite client separately (npm run dev)`);
  console.log(`   Prod: run \`npm run build\` then visit http://localhost:${PORT}\n`);
});
