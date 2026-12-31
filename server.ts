import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import {
  aggregateLiveNews,
  aggregateLiveVideos,
  aggregateLiveEvents,
  fetchFullArticleContent,
  type Citation,
  type Lang,
} from "./server/newsAggregator.ts";
import { registerAndWelcomeSubscriber } from "./server/brevo.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();
app.use(express.json({ limit: "2mb" }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

const MISSING_GEMINI_KEY_MSG =
  "Cette fonctionnalité IA utilise le palier gratuit de Gemini (gemini-helium). Ajoutez une clé gratuite GEMINI_API_KEY dans Settings > Secrets pour l'activer.";

function parseLang(raw: unknown): Lang {
  if (raw === "en" || raw === "de" || raw === "es") return raw;
  return "fr";
}

function getLanguageDirective(lang: Lang): string {
  if (lang === "en") return "Write ALL output text strictly in clear, journalistic English.";
  if (lang === "de") return "Write ALL output text strictly in clear, journalistic German.";
  if (lang === "es") return "Write ALL output text strictly in clear, journalistic Spanish.";
  return "Write ALL output text strictly in clear, refined journalistic French.";
}

function extractCitations(steps: unknown[] | undefined): Citation[] {
  const seen = new Set<string>();
  const sources: Citation[] = [];
  if (!Array.isArray(steps)) return sources;
  for (const rawStep of steps) {
    const step = rawStep as {
      type?: string;
      content?: Array<{
        type?: string;
        annotations?: Array<{ type?: string; url?: string; title?: string }>;
      }>;
    };
    if (step?.type === "model_output" && Array.isArray(step.content)) {
      for (const block of step.content) {
        if (block?.type === "text" && Array.isArray(block.annotations)) {
          for (const ann of block.annotations) {
            if (ann?.type === "url_citation" && ann.url && !seen.has(ann.url)) {
              seen.add(ann.url);
              sources.push({ url: ann.url, title: ann.title });
            }
          }
        }
      }
    }
  }
  return sources;
}

function extractJsonBlock<T>(text: string | undefined): T | null {
  if (!text) return null;
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced?.[1]) {
      try {
        return JSON.parse(fenced[1].trim()) as T;
      } catch {
        // continue
      }
    }
    const objStart = trimmed.indexOf("{");
    const objEnd = trimmed.lastIndexOf("}");
    if (objStart !== -1 && objEnd > objStart) {
      try {
        return JSON.parse(trimmed.slice(objStart, objEnd + 1)) as T;
      } catch {
        // continue
      }
    }
  }
  return null;
}

function handleApiError(res: express.Response, err: unknown, context: string) {
  console.error(`[${context}]`, err);
  const message =
    err instanceof Error ? err.message : "Une erreur est survenue avec le service.";
  const status =
    message.includes("API_KEY_INVALID") || message.includes("PERMISSION_DENIED")
      ? 403
      : message.includes("RESOURCE_EXHAUSTED")
        ? 429
        : 500;
  res.status(status).json({ error: message });
}

app.post("/api/news/live", async (req, res) => {
  try {
    const lang = parseLang(req.body?.language);
    const region = typeof req.body?.region === "string" ? req.body.region.slice(0, 40) : "all";
    const category =
      typeof req.body?.category === "string" ? req.body.category.slice(0, 40) : "all";
    const searchQuery =
      typeof req.body?.query === "string" ? req.body.query.trim().slice(0, 120) : "";

    const payload = await aggregateLiveNews({
      language: lang,
      region,
      category,
      query: searchQuery,
    });

    if (payload.articles.length === 0) {
      res.status(502).json({
        error: "Aucune actualité récente récupérée pour le moment. Réessayez dans quelques instants.",
      });
      return;
    }

    res.json(payload);
  } catch (err) {
    handleApiError(res, err, "api/news/live");
  }
});

app.post("/api/news/article", async (req, res) => {
  try {
    const url = typeof req.body?.url === "string" ? req.body.url.trim().slice(0, 600) : "";
    const title = typeof req.body?.title === "string" ? req.body.title.trim().slice(0, 220) : "";
    const sourceName =
      typeof req.body?.sourceName === "string" ? req.body.sourceName.trim().slice(0, 100) : "";

    if (!url || !url.startsWith("https://")) {
      res.status(400).json({ error: "URL d'article invalide." });
      return;
    }

    const content = await fetchFullArticleContent({ url, title, sourceName });
    res.json(content);
  } catch (err) {
    handleApiError(res, err, "api/news/article");
  }
});

app.post("/api/news/videos", async (_req, res) => {
  try {
    const payload = await aggregateLiveVideos();
    res.json(payload);
  } catch (err) {
    handleApiError(res, err, "api/news/videos");
  }
});

app.post("/api/news/events", async (req, res) => {
  try {
    const lang = parseLang(req.body?.language);
    const payload = await aggregateLiveEvents(lang);
    res.json(payload);
  } catch (err) {
    handleApiError(res, err, "api/news/events");
  }
});

const VALID_NEWSLETTER_REGIONS = new Set([
  "benin",
  "togo",
  "nigeria",
  "ghana",
  "cote-divoire",
  "senegal",
  "cedeao",
]);

const newsletterIpBuckets = new Map<string, { count: number; resetAt: number }>();
const newsletterEmailBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(
  store: Map<string, { count: number; resetAt: number }>,
  key: string,
  max: number,
  windowMs: number
): boolean {
  const now = Date.now();
  if (store.size > 500) {
    for (const [k, v] of store.entries()) {
      if (now >= v.resetAt) store.delete(k);
    }
  }
  const current = store.get(key);
  if (!current || now >= current.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= max) return false;
  current.count += 1;
  return true;
}

app.post("/api/newsletter/subscribe", async (req, res) => {
  try {
    const email =
      typeof req.body?.email === "string"
        ? req.body.email.trim().toLowerCase().slice(0, 160)
        : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: "Veuillez saisir une adresse email valide." });
      return;
    }

    const clientIp =
      (typeof req.headers["x-forwarded-for"] === "string"
        ? req.headers["x-forwarded-for"].split(",")[0]?.trim()
        : req.ip) || "unknown";

    const windowMs = 10 * 60 * 1000;
    if (
      !checkRateLimit(newsletterIpBuckets, clientIp, 6, windowMs) ||
      !checkRateLimit(newsletterEmailBuckets, email, 2, windowMs)
    ) {
      res.status(429).json({
        error: "Trop de demandes rapprochées. Veuillez réessayer dans quelques minutes.",
      });
      return;
    }

    const lang = parseLang(req.body?.language);
    const frequency = req.body?.frequency === "weekly" ? "weekly" : "daily";
    const name =
      typeof req.body?.name === "string" ? req.body.name.trim().slice(0, 80) : undefined;
    const rawRegions: unknown[] = Array.isArray(req.body?.regions) ? req.body.regions : [];
    const regions = Array.from(
      new Set(
        rawRegions
          .map((r) => String(r))
          .filter((r) => VALID_NEWSLETTER_REGIONS.has(r))
      )
    ).slice(0, 7);
    const finalRegions = regions.length > 0 ? regions : ["benin"];

    let headlines = [] as Awaited<ReturnType<typeof aggregateLiveNews>>["articles"];
    try {
      const live = await aggregateLiveNews({
        language: lang,
        region: finalRegions[0] || "all",
        category: "all",
      });
      headlines = live.articles.slice(0, 4);
    } catch {
      headlines = [];
    }

    const result = await registerAndWelcomeSubscriber(
      { email, name, language: lang, frequency, regions: finalRegions },
      headlines
    );

    res.json({ ok: true, ...result });
  } catch (err) {
    handleApiError(res, err, "api/newsletter/subscribe");
  }
});

app.post("/api/news/angle", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({ error: MISSING_GEMINI_KEY_MSG });
      return;
    }

    const lang = parseLang(req.body?.language);
    const topic = typeof req.body?.topic === "string" ? req.body.topic.trim().slice(0, 140) : "";

    if (!topic) {
      res.status(400).json({ error: "Veuillez saisir ou choisir un sujet d'analyse." });
      return;
    }

    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      tools: [{ type: "google_search" }],
      system_instruction: `You are a West African geopolitical and economic analyst for BéninActu. Compare how Benin and neighboring ECOWAS countries (Togo, Nigeria, Ghana, Côte d'Ivoire, Senegal) experience or frame the same issue. Stay balanced, factual, and grounded in search results. ${getLanguageDirective(lang)} Return ONLY valid JSON:
{
  "topic": "refined topic title (max 100 chars)",
  "consensus": "what most West African sources agree on (max 300 chars)",
  "beninLens": "specific angle, opportunity, or challenge for Benin (max 320 chars)",
  "regionalViews": [
    { "country": "country name", "perspective": "concise factual angle (max 200 chars)" }
  ],
  "takeaway": "practical actionable insight for a Beninese citizen or entrepreneur (max 240 chars)"
}`,
      input: `Analyze this topic across Benin and West Africa using current verified news: "${topic}". Provide 3 to 4 distinct country perspectives in regionalViews.`,
      store: false,
    });

    const citations = extractCitations(interaction.steps as unknown[] | undefined);
    const parsed = extractJsonBlock<{
      topic?: string;
      consensus?: string;
      beninLens?: string;
      regionalViews?: Array<{ country?: string; perspective?: string }>;
      takeaway?: string;
    }>(interaction.output_text);

    if (!parsed?.consensus || !parsed?.beninLens) {
      res.status(502).json({ error: "Analyse régionale incomplète. Veuillez réessayer." });
      return;
    }

    res.json({
      topic: String(parsed.topic || topic).slice(0, 140),
      consensus: String(parsed.consensus).slice(0, 360),
      beninLens: String(parsed.beninLens).slice(0, 400),
      regionalViews: Array.isArray(parsed.regionalViews)
        ? parsed.regionalViews.slice(0, 4).map((v) => ({
            country: String(v.country || "").slice(0, 50),
            perspective: String(v.perspective || "").slice(0, 260),
          }))
        : [],
      takeaway: String(parsed.takeaway || "").slice(0, 300),
      sources: citations,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    handleApiError(res, err, "api/news/angle");
  }
});

async function startServer() {
  if (process.env.NODE_ENV === "production") {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.use((_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BéninActu server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
