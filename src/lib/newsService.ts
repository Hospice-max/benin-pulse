import {
  collection,
  doc,
  setDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
  type Unsubscribe,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "@/lib/firebase";
import type { Lang } from "@/lib/i18n";

export interface SourceCitation {
  url: string;
  title?: string;
}

export interface LiveArticle {
  id: string;
  title: string;
  summary: string;
  whyItMatters?: string;
  sourceName: string;
  sourceUrl: string;
  imageUrl?: string;
  publishedAt?: string;
  category: string;
  region: string;
  language: Lang;
  readMinutes: number;
  isCritical?: boolean;
}

export interface FullArticleContent {
  title: string;
  sourceName: string;
  sourceUrl: string;
  imageUrl?: string;
  author?: string;
  publishedAt?: string;
  paragraphs: string[];
  readable: boolean;
}

export interface LiveVideoItem {
  id: string;
  videoId: string;
  title: string;
  channelName: string;
  thumbnailUrl: string;
  watchUrl: string;
  embedUrl: string;
  publishedAt: string;
  isShort: boolean;
  region: string;
}

export interface LiveEventItem {
  id: string;
  title: string;
  summary: string;
  dateLabel: string;
  location: string;
  category: string;
  sourceName: string;
  sourceUrl: string;
  imageUrl?: string;
  featured?: boolean;
}

export interface RegionalAngle {
  topic: string;
  consensus: string;
  beninLens: string;
  regionalViews: Array<{ country: string; perspective: string }>;
  takeaway: string;
  sources: SourceCitation[];
  generatedAt: string;
}

function makeSlugId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, "");
}

function safeHttpsUrl(url: string): string {
  const trimmed = (url || "").trim().slice(0, 600);
  if (trimmed.startsWith("https://")) return trimmed;
  return "https://www.rfi.fr/fr/afrique/";
}

function safeHttpsImageUrl(url: unknown): string | undefined {
  if (typeof url !== "string") return undefined;
  const trimmed = url.trim().slice(0, 600);
  if (!trimmed.startsWith("https://")) return undefined;
  return trimmed;
}

const VALID_CATEGORIES = new Set([
  "politique",
  "economie",
  "sport",
  "societe",
  "culture",
  "international",
  "sante",
  "technologie",
]);

const VALID_REGIONS = new Set([
  "benin",
  "togo",
  "nigeria",
  "ghana",
  "cote-divoire",
  "senegal",
  "cedeao",
]);

export async function fetchLiveNewsFromApi(params: {
  language: Lang;
  region: string;
  category: string;
  query?: string;
}): Promise<{ articles: LiveArticle[]; sources: SourceCitation[]; generatedAt: string }> {
  const res = await fetch("/api/news/live", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "Impossible de récupérer les actualités en direct.");
  }

  const articles: LiveArticle[] = (data.articles || []).map(
    (item: Record<string, unknown>, idx: number) => {
      const cat = VALID_CATEGORIES.has(String(item.category))
        ? String(item.category)
        : "societe";
      const reg = VALID_REGIONS.has(String(item.region)) ? String(item.region) : "benin";
      return {
        id: makeSlugId(`art${idx}`),
        title: String(item.title || "").slice(0, 200),
        summary: String(item.summary || "").slice(0, 600),
        whyItMatters: item.whyItMatters ? String(item.whyItMatters).slice(0, 300) : undefined,
        sourceName: String(item.sourceName || "Presse Régionale").slice(0, 100),
        sourceUrl: safeHttpsUrl(String(item.sourceUrl || "")),
        imageUrl: safeHttpsImageUrl(item.imageUrl),
        publishedAt:
          typeof item.publishedAt === "string" && item.publishedAt.length > 0
            ? item.publishedAt
            : undefined,
        category: cat,
        region: reg,
        language: params.language,
        readMinutes: Math.max(1, Math.min(30, Number(item.readMinutes) || 2)),
        isCritical: Boolean(item.isCritical),
      };
    }
  );

  return {
    articles,
    sources: Array.isArray(data.sources) ? data.sources : [],
    generatedAt: data.generatedAt || new Date().toISOString(),
  };
}

export async function fetchFullArticle(article: LiveArticle): Promise<FullArticleContent> {
  const res = await fetch("/api/news/article", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url: article.sourceUrl,
      title: article.title,
      sourceName: article.sourceName,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "Impossible de charger l'article.");
  }
  return {
    title: String(data.title || article.title),
    sourceName: String(data.sourceName || article.sourceName),
    sourceUrl: safeHttpsUrl(String(data.sourceUrl || article.sourceUrl)),
    imageUrl: safeHttpsImageUrl(data.imageUrl) || article.imageUrl,
    author: data.author ? String(data.author) : undefined,
    publishedAt: data.publishedAt ? String(data.publishedAt) : article.publishedAt,
    paragraphs: Array.isArray(data.paragraphs)
      ? data.paragraphs.map((p: unknown) => String(p))
      : [],
    readable: Boolean(data.readable),
  };
}

export async function fetchLiveVideos(): Promise<{
  videos: LiveVideoItem[];
  generatedAt: string;
}> {
  const res = await fetch("/api/news/videos", { method: "POST" });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "Impossible de récupérer les vidéos.");
  }
  return {
    videos: Array.isArray(data.videos) ? data.videos : [],
    generatedAt: data.generatedAt || new Date().toISOString(),
  };
}

export async function fetchLiveEvents(language: Lang): Promise<{
  events: LiveEventItem[];
  generatedAt: string;
}> {
  const res = await fetch("/api/news/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ language }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "Impossible de récupérer les évènements.");
  }
  return {
    events: Array.isArray(data.events) ? data.events : [],
    generatedAt: data.generatedAt || new Date().toISOString(),
  };
}

export async function analyzeRegionalAngle(params: {
  language: Lang;
  topic: string;
}): Promise<RegionalAngle> {
  const res = await fetch("/api/news/angle", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "Impossible d'analyser les angles régionaux.");
  }
  return {
    topic: String(data.topic || params.topic),
    consensus: String(data.consensus || ""),
    beninLens: String(data.beninLens || ""),
    regionalViews: Array.isArray(data.regionalViews) ? data.regionalViews : [],
    takeaway: String(data.takeaway || ""),
    sources: Array.isArray(data.sources) ? data.sources : [],
    generatedAt: data.generatedAt || new Date().toISOString(),
  };
}

/** Real-time listener on public Firestore articles collection (if any are published) */
export function subscribeToPublicArticles(
  onData: (articles: LiveArticle[]) => void
): Unsubscribe {
  const q = query(collection(db, "articles"), orderBy("createdAt", "desc"), limit(24));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: LiveArticle[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ""),
          summary: String(data.summary || ""),
          whyItMatters: data.whyItMatters ? String(data.whyItMatters) : undefined,
          sourceName: String(data.sourceName || ""),
          sourceUrl: String(data.sourceUrl || ""),
          imageUrl: safeHttpsImageUrl(data.imageUrl),
          category: String(data.category || "societe"),
          region: String(data.region || "benin"),
          language: (data.language as Lang) || "fr",
          readMinutes: Number(data.readMinutes) || 2,
        };
      });
      onData(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, "articles");
    }
  );
}

export interface NewsletterSubscribeResult {
  configured: boolean;
  contactSynced: boolean;
  emailSent: boolean;
  rateLimited?: boolean;
}

/** Save newsletter subscription securely in Firebase Firestore and trigger Brevo sync + welcome email */
export async function subscribeToNewsletter(input: {
  email: string;
  name?: string;
  language: Lang;
  frequency: "daily" | "weekly";
  regions: string[];
}): Promise<NewsletterSubscribeResult> {
  const normalizedEmail = input.email.trim().toLowerCase().slice(0, 160);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new Error("Veuillez saisir une adresse email valide.");
  }

  const safeId = `sub_${normalizedEmail.replace(/[^a-z0-9]/g, "_").slice(0, 110)}`;
  const cleanRegions = input.regions.slice(0, 7);
  const trimmedName = input.name?.trim().slice(0, 80);

  const payload: Record<string, unknown> = {
    email: normalizedEmail,
    language: input.language,
    frequency: input.frequency,
    regions: cleanRegions,
    createdAt: serverTimestamp(),
  };
  if (trimmedName) {
    payload.name = trimmedName;
  }

  try {
    await setDoc(doc(db, "newsletter_subscribers", safeId), payload);
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `newsletter_subscribers/${safeId}`
    );
  }

  try {
    const res = await fetch("/api/newsletter/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: normalizedEmail,
        name: trimmedName,
        language: input.language,
        frequency: input.frequency,
        regions: cleanRegions,
      }),
    });

    if (res.status === 429) {
      return { configured: true, contactSynced: false, emailSent: false, rateLimited: true };
    }
    if (!res.ok) {
      return { configured: true, contactSynced: false, emailSent: false };
    }

    const data = await res.json();
    return {
      configured: Boolean(data?.configured),
      contactSynced: Boolean(data?.contactSynced),
      emailSent: Boolean(data?.emailSent),
    };
  } catch {
    return { configured: false, contactSynced: false, emailSent: false };
  }
}
