export type Lang = "fr" | "en" | "de" | "es";

export interface Citation {
  url: string;
  title?: string;
}

export interface AggregatedArticle {
  title: string;
  summary: string;
  sourceName: string;
  sourceUrl: string;
  imageUrl?: string;
  category: string;
  region: string;
  readMinutes: number;
  publishedAt: string;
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

interface DirectFeedDef {
  name: string;
  url: string;
  lang: "fr" | "en";
  defaultRegion: string;
  isBeninDirect: boolean;
  filterWestAfrica?: boolean;
}

const DIRECT_FEEDS: DirectFeedDef[] = [
  // Bénin — presse & médias directs vérifiés
  {
    name: "Bénin Web TV",
    url: "https://beninwebtv.com/feed/",
    lang: "fr",
    defaultRegion: "benin",
    isBeninDirect: true,
  },
  {
    name: "Le Matinal",
    url: "https://lematinal.bj/feed/",
    lang: "fr",
    defaultRegion: "benin",
    isBeninDirect: true,
  },
  {
    name: "Matin Libre",
    url: "https://matinlibre.com/feed/",
    lang: "fr",
    defaultRegion: "benin",
    isBeninDirect: true,
  },
  {
    name: "24 Heures au Bénin",
    url: "https://www.24haubenin.info/spip.php?page=backend",
    lang: "fr",
    defaultRegion: "benin",
    isBeninDirect: true,
  },
  {
    name: "Bip Radio",
    url: "https://bipradio.com/feed/",
    lang: "fr",
    defaultRegion: "benin",
    isBeninDirect: true,
  },
  {
    name: "SRTB Bénin",
    url: "https://srtb.bj/feed/",
    lang: "fr",
    defaultRegion: "benin",
    isBeninDirect: true,
  },
  {
    name: "Le Potentiel",
    url: "https://lepotentiel.bj/feed/",
    lang: "fr",
    defaultRegion: "benin",
    isBeninDirect: true,
  },
  {
    name: "Les Pharaons",
    url: "https://lespharaons.com/feed/",
    lang: "fr",
    defaultRegion: "benin",
    isBeninDirect: true,
  },

  // Sous-région CEDEAO & Afrique de l'Ouest (FR)
  {
    name: "RFI Afrique",
    url: "https://www.rfi.fr/fr/afrique/rss",
    lang: "fr",
    defaultRegion: "cedeao",
    isBeninDirect: false,
    filterWestAfrica: true,
  },
  {
    name: "BBC Afrique",
    url: "https://feeds.bbci.co.uk/afrique/rss.xml",
    lang: "fr",
    defaultRegion: "cedeao",
    isBeninDirect: false,
    filterWestAfrica: true,
  },
  {
    name: "Africanews",
    url: "https://fr.africanews.com/feed/",
    lang: "fr",
    defaultRegion: "cedeao",
    isBeninDirect: false,
    filterWestAfrica: true,
  },
  {
    name: "Jeune Afrique",
    url: "https://www.jeuneafrique.com/feed/",
    lang: "fr",
    defaultRegion: "cedeao",
    isBeninDirect: false,
    filterWestAfrica: true,
  },
  {
    name: "PressAfrik",
    url: "https://www.pressafrik.com/xml/syndication.rss",
    lang: "fr",
    defaultRegion: "senegal",
    isBeninDirect: false,
  },

  // Sous-région CEDEAO & Afrique de l'Ouest (EN)
  {
    name: "RFI Africa",
    url: "https://www.rfi.fr/en/africa/rss",
    lang: "en",
    defaultRegion: "cedeao",
    isBeninDirect: false,
    filterWestAfrica: true,
  },
  {
    name: "BBC Africa",
    url: "https://feeds.bbci.co.uk/news/world/africa/rss.xml",
    lang: "en",
    defaultRegion: "cedeao",
    isBeninDirect: false,
    filterWestAfrica: true,
  },
  {
    name: "Africanews EN",
    url: "https://www.africanews.com/feed/",
    lang: "en",
    defaultRegion: "cedeao",
    isBeninDirect: false,
    filterWestAfrica: true,
  },
  {
    name: "Punch Nigeria",
    url: "https://punchng.com/feed/",
    lang: "en",
    defaultRegion: "nigeria",
    isBeninDirect: false,
  },
];

interface YouTubeFeedDef {
  name: string;
  channelId: string;
  defaultRegion: string;
  filterWestAfrica?: boolean;
}

const YOUTUBE_FEEDS: YouTubeFeedDef[] = [
  { name: "Bénin TV / SRTB", channelId: "UCmPXzeJaO7nrA87GIz3N6wQ", defaultRegion: "benin" },
  { name: "Bénin Web TV", channelId: "UCVq3IlladzCtFlwfMNmzEuw", defaultRegion: "benin" },
  { name: "BBC Afrique", channelId: "UCBte7YLdJx-O_YljuvN6whg", defaultRegion: "cedeao", filterWestAfrica: true },
  { name: "Africanews", channelId: "UC25EuGAePOPvPrUA5cmu3dQ", defaultRegion: "cedeao", filterWestAfrica: true },
  { name: "TV5MONDE Info", channelId: "UCzKH70qfN_yuXq3s91fdwmg", defaultRegion: "cedeao", filterWestAfrica: true },
  { name: "France 24", channelId: "UCCCPCZNChQdGa9EkATeye4g", defaultRegion: "cedeao", filterWestAfrica: true },
  { name: "France 24 EN", channelId: "UCQfwfsi5VrQ8yKZ-UWmAEFg", defaultRegion: "cedeao", filterWestAfrica: true },
];

// Strict server-side allowlist for fetching og:image & full article text (prevents SSRF)
const ALLOWED_ARTICLE_HOSTS = [
  "beninwebtv.com",
  "lematinal.bj",
  "matinlibre.com",
  "24haubenin.info",
  "bipradio.com",
  "srtb.bj",
  "lepotentiel.bj",
  "lespharaons.com",
  "rfi.fr",
  "bbc.com",
  "bbci.co.uk",
  "africanews.com",
  "jeuneafrique.com",
  "pressafrik.com",
  "punchng.com",
];

const UPGRADE_TO_HTTPS_IMAGE_HOSTS = [
  "images.euronews.com",
  "fr.africanews.com",
  "www.africanews.com",
  "static.euronews.com",
  "ichef.bbci.co.uk",
];

const WEST_AFRICA_KEYWORDS =
  /(^|[^\p{L}])(bénin|benin|béninois\w*|cotonou|porto-novo|parakou|ouidah|abomey|togo|lomé|lome|togolais\w*|nigeria|nigérian\w*|nigerian|lagos|abuja|ghana|accra|ghanaéen\w*|côte d'ivoire|cote d'ivoire|ivoirien\w*|abidjan|ivory coast|elfenbeinküste|costa de marfil|sénégal|senegal|sénégalais\w*|dakar|cedeao|ecowas|uemoa|afrique de l'ouest|west africa|westafrika|áfrica occidental|sahel|mali|bamako|burkina|ouagadougou|niger|niamey|guinée|guinee|conakry|libéria|liberia|sierra leone|gambie|gambia|bissau|cap-vert|fcfa|vodun|guépards|guepards)([^\p{L}]|$)/iu;

const CRITICAL_KEYWORDS =
  /(^|[^\p{L}])(coup d'état|coup d’état|putsch|attentat\w*|terroris\w*|crise|urgence|alerte|inondation\w*|catastrophe|meurtre\w*|assassin\w*|guerre|arrestation\w*|interpellé\w*|interpellations|émeute\w*|violences|sécurité|attaque\w*|kidnap\w*|explosi\w*|incendie|décès|effondrement|corruption|gazoduc|milliards|crisis|emergency|flood\w*|attack\w*|coup|arrest\w*|riot\w*|violence|war|death|explosion|terror\w*|pipeline|billions|putsch|krise|notfall|angriff|crisis|emergencia|ataque|golpe)([^\p{L}]|$)/iu;

const BAD_IMAGE_PATTERN =
  /(logo|avatar|icon|favicon|placeholder|default[-_]?(?:img|image)|blank\.|pixel|tracker|spacer|1x1|sprite|badge|emoji|s\.w\.org\/images)/i;

const TINY_THUMB_PATTERN = /\/L\d{1,3}xH\d{1,3}\/|-\d{2,3}x\d{2,3}\.(?:jpe?g|png|webp)/i;

const ogImageCache = new Map<string, { expiresAt: number; url: string | null }>();
const OG_CACHE_TTL_MS = 60 * 60 * 1000;

const articleCache = new Map<string, { expiresAt: number; data: FullArticleContent }>();
const ARTICLE_CACHE_TTL_MS = 15 * 60 * 1000;

const feedResultCache = new Map<
  string,
  { expiresAt: number; payload: { articles: AggregatedArticle[]; sources: Citation[]; generatedAt: string } }
>();
const FEED_CACHE_TTL_MS = 2 * 60 * 1000;

let videoCache: { expiresAt: number; videos: LiveVideoItem[]; generatedAt: string } | null = null;
const eventsCache = new Map<string, { expiresAt: number; events: LiveEventItem[]; generatedAt: string }>();

function decodeXmlEntities(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_m, code) => String.fromCharCode(Number(code)))
    .replace(/&nbsp;/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function decodeUrlEntities(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&#0*38;/g, "&")
    .replace(/&quot;/g, "")
    .trim();
}

function detectCategoryFromText(text: string): string {
  const t = text.toLowerCase();
  if (
    /(^|[^\p{L}])(politique|gouvernement|élection\w*|president|président\w*|ministre\w*|parlement|assemblée|sénat|diplomat\w*|coup d'état|coup d’état|putsch|interpell\w*|arrêté\w*|détention|detention|election\w*|government|border|security|opposition|préfet|prefet|justice|politik|wahl|política|elección)([^\p{L}]|$)/u.test(
      t
    )
  ) {
    return "politique";
  }
  if (
    /(^|[^\p{L}])(économie|economie|finance\w*|budget|investissement\w*|port|commerce|commercial\w*|industri\w*|fcfa|uemoa|banque|croissance|entreprise\w*|transport|pétrole|petrole|funding|highway|economy|trade|bank|market|projects|ebid|emploi|employabilité|wirtschaft|economía)([^\p{L}]|$)/u.test(
      t
    )
  ) {
    return "economie";
  }
  if (
    /(^|[^\p{L}])(sport\w*|football|handball|can|match|guépards|guepards|coupe|championnat|olymp\w*|joj|fifa|caf|goal|league|ligue|médaille\w*|rohr|stade|fußball|fútbol|deporte)([^\p{L}]|$)/u.test(
      t
    )
  ) {
    return "sport";
  }
  if (
    /(^|[^\p{L}])(santé|sante|hôpital|hopital|hospitalier|médecin\w*|vaccin\w*|maladie\w*|oms|health|hospital|medical|gesundheit|salud)([^\p{L}]|$)/u.test(
      t
    )
  ) {
    return "sante";
  }
  if (
    /(^|[^\p{L}])(technologie|numérique|numerique|startup\w*|ia|intelligence artificielle|digital|internet|cyber\w*|tech|telecom|fintech|mobile|solaire|technologie|tecnología)([^\p{L}]|$)/u.test(
      t
    )
  ) {
    return "technologie";
  }
  if (
    /(^|[^\p{L}])(culture\w*|musique|musical\w*|cinéma|cinema|festival|art|patrimoine|ouidah|vodun|tofâ|tofa|musée|musee|concert|humour|comedy|heritage|réveillon|nouvel an|kultur|cultura)([^\p{L}]|$)/u.test(
      t
    )
  ) {
    return "culture";
  }
  if (
    /(^|[^\p{L}])(cedeao|ecowas|uemoa|international\w*|sommet|summit|bilateral|migration|afrique de l'ouest|west africa|onu|union africaine)([^\p{L}]|$)/u.test(
      t
    )
  ) {
    return "international";
  }
  return "societe";
}

function detectRegionFromText(text: string, fallback: string): string {
  const t = text.toLowerCase();
  if (
    /(^|[^\p{L}])(bénin|benin|béninois\w*|cotonou|porto-novo|parakou|abomey|ouidah|bohicon|talon|wadagni|sèmè|guépards|guepards|vodun|tofâ)([^\p{L}]|$)/u.test(
      t
    )
  ) {
    return "benin";
  }
  if (/(^|[^\p{L}])(togo|togolais\w*|lomé|lome)([^\p{L}]|$)/u.test(t)) return "togo";
  if (/(^|[^\p{L}])(nigeria|nigerian|nigérian\w*|lagos|abuja|tinubu|naira|dangote)([^\p{L}]|$)/u.test(t)) {
    return "nigeria";
  }
  if (/(^|[^\p{L}])(ghana|ghanaéen\w*|accra|kumasi|cedi|mahama|bawumia)([^\p{L}]|$)/u.test(t)) {
    return "ghana";
  }
  if (
    /(^|[^\p{L}])(côte d'ivoire|cote d'ivoire|ivoirien\w*|abidjan|yamoussoukro|ivory coast|elfenbeinküste|costa de marfil|ouattara)([^\p{L}]|$)/u.test(
      t
    )
  ) {
    return "cote-divoire";
  }
  if (/(^|[^\p{L}])(sénégal|senegal|sénégalais\w*|dakar|diomaye|sonko)([^\p{L}]|$)/u.test(t)) {
    return "senegal";
  }
  if (/(^|[^\p{L}])(cedeao|ecowas|uemoa|west africa|westafrika|áfrica occidental|afrique de l'ouest)([^\p{L}]|$)/u.test(t)) {
    return "cedeao";
  }
  return fallback === "all" ? "cedeao" : fallback;
}

function normalizeImageUrl(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  let clean = decodeUrlEntities(raw);
  if (!clean) return undefined;
  if (clean.startsWith("//")) clean = `https:${clean}`;

  let parsed: URL;
  try {
    parsed = new URL(clean);
  } catch {
    return undefined;
  }

  if (parsed.protocol === "http:") {
    if (UPGRADE_TO_HTTPS_IMAGE_HOSTS.some((h) => parsed.hostname === h || parsed.hostname.endsWith(`.${h}`))) {
      parsed.protocol = "https:";
    } else {
      return undefined;
    }
  }
  if (parsed.protocol !== "https:") return undefined;

  let href = parsed.toString();
  if (parsed.hostname === "ichef.bbci.co.uk") {
    href = href.replace(/\/ws\/(?:240|320|480)\//, "/ws/800/");
  }

  if (BAD_IMAGE_PATTERN.test(href) || TINY_THUMB_PATTERN.test(href)) {
    return undefined;
  }
  if (href.length > 600) return undefined;
  return href;
}

function extractImageFromRssBlock(block: string): string | undefined {
  const candidates: string[] = [];

  const mediaContent = block.match(/<media:content[^>]+url=["']([^"']+)["']/i)?.[1];
  if (mediaContent) candidates.push(mediaContent);

  const mediaThumb = block.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i)?.[1];
  if (mediaThumb) candidates.push(mediaThumb);

  const enclosure = block.match(/<enclosure[^>]+url=["']([^"']+)["'][^>]*>/i);
  if (enclosure?.[1] && (!/type=/.test(enclosure[0]) || /type=["']image\//i.test(enclosure[0]))) {
    candidates.push(enclosure[1]);
  }

  const encoded = block.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/i)?.[1] ?? "";
  const desc = block.match(/<description>([\s\S]*?)<\/description>/i)?.[1] ?? "";
  for (const html of [encoded, desc]) {
    const imgMatches = html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi);
    for (const m of imgMatches) {
      if (m[1]) candidates.push(m[1]);
    }
  }

  for (const cand of candidates) {
    const valid = normalizeImageUrl(cand);
    if (valid) return valid;
  }
  return undefined;
}

export function isAllowedPublisherUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" || parsed.port) return false;
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_ARTICLE_HOSTS.some(
      (allowed) => host === allowed || host.endsWith(`.${allowed}`)
    );
  } catch {
    return false;
  }
}

function normalizeArticleUrl(raw: string): string | undefined {
  let clean = decodeUrlEntities(raw);
  if (!clean) return undefined;
  try {
    const parsed = new URL(clean);
    if (parsed.protocol === "http:" && isAllowedPublisherUrl(clean.replace(/^http:/, "https:"))) {
      parsed.protocol = "https:";
      clean = parsed.toString();
    }
    if (parsed.protocol !== "https:") return undefined;
    return clean.slice(0, 580);
  } catch {
    return undefined;
  }
}

function localeForLang(lang: Lang): string {
  if (lang === "en") return "en-GB";
  if (lang === "de") return "de-DE";
  if (lang === "es") return "es-ES";
  return "fr-FR";
}

function fallbackSummaryForLang(lang: Lang, sourceName: string, dateLabel: string): string {
  if (lang === "en") return `Published by ${sourceName} on ${dateLabel}. Open to read the full dispatch.`;
  if (lang === "de") return `Veröffentlicht von ${sourceName} am ${dateLabel}. Öffnen, um den vollständigen Bericht zu lesen.`;
  if (lang === "es") return `Publicado por ${sourceName} el ${dateLabel}. Abre la ficha para leer el artículo completo.`;
  return `Publié par ${sourceName} le ${dateLabel}. Ouvrez l'article pour lire le reportage complet.`;
}

async function fetchOgImage(articleUrl: string): Promise<string | undefined> {
  if (!isAllowedPublisherUrl(articleUrl)) return undefined;

  const cached = ogImageCache.get(articleUrl);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.url ?? undefined;
  }

  try {
    const resp = await fetch(articleUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; BeninActu/1.0; +https://beninactu.app)",
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(4500),
    });

    if (!resp.ok || !isAllowedPublisherUrl(resp.url)) {
      ogImageCache.set(articleUrl, { expiresAt: Date.now() + 10 * 60 * 1000, url: null });
      return undefined;
    }

    const reader = resp.body?.getReader();
    let html = "";
    if (reader) {
      const decoder = new TextDecoder("utf-8", { fatal: false });
      while (html.length < 85_000) {
        const { done, value } = await reader.read();
        if (done) break;
        html += decoder.decode(value, { stream: true });
        if (html.includes("</head>")) break;
      }
      try {
        await reader.cancel();
      } catch {
        // ignore cancel error
      }
    } else {
      html = (await resp.text()).slice(0, 85_000);
    }

    const rawCandidates = [
      html.match(/<meta[^>]+property=["']og:image:secure_url["'][^>]+content=["']([^"']+)["']/i)?.[1],
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image:secure_url["']/i)?.[1],
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1],
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1],
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i)?.[1],
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i)?.[1],
    ];

    for (const raw of rawCandidates) {
      const normalized = normalizeImageUrl(raw);
      if (normalized) {
        ogImageCache.set(articleUrl, { expiresAt: Date.now() + OG_CACHE_TTL_MS, url: normalized });
        return normalized;
      }
    }

    ogImageCache.set(articleUrl, { expiresAt: Date.now() + OG_CACHE_TTL_MS, url: null });
    return undefined;
  } catch {
    ogImageCache.set(articleUrl, { expiresAt: Date.now() + 5 * 60 * 1000, url: null });
    return undefined;
  }
}

export async function fetchFullArticleContent(params: {
  url: string;
  title?: string;
  sourceName?: string;
}): Promise<FullArticleContent> {
  const safeUrl = normalizeArticleUrl(params.url);
  if (!safeUrl) {
    return {
      title: params.title || "",
      sourceName: params.sourceName || "",
      sourceUrl: params.url,
      paragraphs: [],
      readable: false,
    };
  }

  const cached = articleCache.get(safeUrl);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  if (!isAllowedPublisherUrl(safeUrl)) {
    return {
      title: params.title || "",
      sourceName: params.sourceName || "",
      sourceUrl: safeUrl,
      paragraphs: [],
      readable: false,
    };
  }

  try {
    const resp = await fetch(safeUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; BeninActu/1.0; +https://beninactu.app)",
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(6500),
    });

    if (!resp.ok || !isAllowedPublisherUrl(resp.url)) {
      return {
        title: params.title || "",
        sourceName: params.sourceName || "",
        sourceUrl: safeUrl,
        paragraphs: [],
        readable: false,
      };
    }

    const html = (await resp.text()).slice(0, 450_000);

    const ogImg = normalizeImageUrl(
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
        html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1]
    );
    const metaAuthor = decodeXmlEntities(
      html.match(/<meta[^>]+name=["']author["'][^>]+content=["']([^"']+)["']/i)?.[1] || ""
    );
    const metaDate =
      html.match(/<meta[^>]+property=["']article:published_time["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      "";
    const metaTitle = decodeXmlEntities(
      html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
        html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ||
        params.title ||
        ""
    );

    // Strip scripts, styles, nav, header, footer, aside, forms before extracting prose paragraphs
    const articleContainer =
      html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)?.[1] ||
      html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] ||
      html;

    const cleanedHtml = articleContainer
      .replace(/<(script|style|noscript|svg|iframe|nav|header|footer|aside|form|button|figure)[^>]*>[\s\S]*?<\/\1>/gi, " ");

    const rawParagraphs = [...cleanedHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) =>
      decodeXmlEntities(m[1])
    );

    const boilerplate =
      /(cookies?|accepter|abonnez-vous|newsletter|tous droits réservés|copyright|read more|lire aussi|suivez-nous|partager sur|politique de confidentialité|subscribe|sign up|whatsapp|téléchargez)/i;

    const seen = new Set<string>();
    const paragraphs: string[] = [];
    for (const p of rawParagraphs) {
      if (p.length < 48 || p.length > 1600) continue;
      if (boilerplate.test(p) && p.length < 130) continue;
      const key = p.toLowerCase().slice(0, 60);
      if (seen.has(key)) continue;
      seen.add(key);
      paragraphs.push(p);
      if (paragraphs.length >= 24) break;
    }

    const result: FullArticleContent = {
      title: metaTitle || params.title || "",
      sourceName: params.sourceName || "",
      sourceUrl: safeUrl,
      imageUrl: ogImg,
      author: metaAuthor || undefined,
      publishedAt: metaDate || undefined,
      paragraphs,
      readable: paragraphs.length >= 2,
    };

    articleCache.set(safeUrl, { expiresAt: Date.now() + ARTICLE_CACHE_TTL_MS, data: result });
    return result;
  } catch {
    return {
      title: params.title || "",
      sourceName: params.sourceName || "",
      sourceUrl: safeUrl,
      paragraphs: [],
      readable: false,
    };
  }
}

function parseDirectFeedXml(xml: string, def: DirectFeedDef): AggregatedArticle[] {
  const items: AggregatedArticle[] = [];
  const itemMatches = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) ?? [];

  for (const block of itemMatches.slice(0, 22)) {
    const rawTitle = block.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
    const rawLink =
      block.match(/<link[^>]*>([\s\S]*?)<\/link>/i)?.[1] ??
      block.match(/<guid[^>]*>([\s\S]*?)<\/guid>/i)?.[1] ??
      "";
    const rawDesc = block.match(/<description[^>]*>([\s\S]*?)<\/description>/i)?.[1] ?? "";
    const rawDate =
      block.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i)?.[1] ??
      block.match(/<dc:date[^>]*>([\s\S]*?)<\/dc:date>/i)?.[1] ??
      "";

    const title = decodeXmlEntities(rawTitle);
    const sourceUrl = normalizeArticleUrl(rawLink);
    if (!title || title.length < 15 || !sourceUrl || /[ƙɗɓƴ]/.test(title)) continue;

    let desc = decodeXmlEntities(rawDesc)
      .replace(/The post .* appeared first on .*$/i, "")
      .replace(/Lire la suite.*$/i, "")
      .replace(/\[\.\.\.\]|\[…\]/g, "…")
      .trim();

    if (desc.toLowerCase().startsWith(title.toLowerCase().slice(0, 32))) {
      desc = desc.slice(title.length).replace(/^[\s:—–-]+/, "").trim();
    }

    const combinedForDetection = `${title} ${desc}`;
    if (def.filterWestAfrica && !WEST_AFRICA_KEYWORDS.test(combinedForDetection)) {
      continue;
    }

    const parsedDate = rawDate ? new Date(rawDate.trim()) : new Date();
    const validDate = !Number.isNaN(parsedDate.getTime()) ? parsedDate : new Date();
    const publishedAt = validDate.toISOString();

    const dateLabel = validDate.toLocaleDateString(localeForLang(def.lang), {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    if (desc.length < 30) {
      desc = fallbackSummaryForLang(def.lang, def.name, dateLabel);
    }

    const imageUrl = extractImageFromRssBlock(block);
    const category = detectCategoryFromText(title) !== "societe"
      ? detectCategoryFromText(title)
      : detectCategoryFromText(combinedForDetection);

    const detectedRegion = detectRegionFromText(title, def.defaultRegion);
    const region = def.isBeninDirect
      ? /(guinée-bissau|sénégal|senegal|cote d'ivoire|côte d'ivoire|ghana|nigeria|togo|mali|niger|burkina)/i.test(title)
        ? detectedRegion
        : "benin"
      : detectRegionFromText(combinedForDetection, def.defaultRegion);

    items.push({
      title: title.slice(0, 200),
      summary: desc.slice(0, 420),
      sourceName: def.name,
      sourceUrl,
      imageUrl,
      category,
      region,
      readMinutes: Math.max(2, Math.min(7, Math.ceil((title.length + desc.length) / 220))),
      publishedAt,
      isCritical: CRITICAL_KEYWORDS.test(title),
    });
  }

  return items;
}

async function fetchDirectFeed(def: DirectFeedDef): Promise<AggregatedArticle[]> {
  try {
    const resp = await fetch(def.url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; BeninActu/1.0; +https://beninactu.app)",
        Accept: "application/rss+xml, application/xml, text/xml, */*",
      },
      signal: AbortSignal.timeout(6500),
    });
    if (!resp.ok) return [];
    const xml = await resp.text();
    return parseDirectFeedXml(xml, def);
  } catch {
    return [];
  }
}

function parseGoogleNewsXml(
  xml: string,
  fallbackRegion: string,
  lang: Lang
): AggregatedArticle[] {
  const items: AggregatedArticle[] = [];
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
  for (const block of itemMatches.slice(0, 18)) {
    const rawTitle = block.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "";
    const rawLink = block.match(/<link>([\s\S]*?)<\/link>/)?.[1] ?? "";
    const rawDesc = block.match(/<description>([\s\S]*?)<\/description>/)?.[1] ?? "";
    const rawSource = block.match(/<source[^>]*>([\s\S]*?)<\/source>/)?.[1] ?? "";
    const rawDate = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/)?.[1] ?? "";

    let title = decodeXmlEntities(rawTitle);
    let sourceName = decodeXmlEntities(rawSource);
    const dashIdx = title.lastIndexOf(" - ");
    if (dashIdx > 20) {
      if (!sourceName) sourceName = title.slice(dashIdx + 3).trim();
      title = title.slice(0, dashIdx).trim();
    }
    if (!sourceName) sourceName = lang === "en" ? "Regional Press" : "Presse Régionale";

    const sourceUrl = normalizeArticleUrl(rawLink);
    if (!title || title.length < 15 || !sourceUrl || /[ƙɗɓƴ]/.test(title)) continue;

    let desc = decodeXmlEntities(rawDesc);
    if (desc.toLowerCase().startsWith(title.toLowerCase().slice(0, 28))) {
      desc = "";
    }
    const parsedDate = rawDate ? new Date(rawDate) : new Date();
    const validDate = !Number.isNaN(parsedDate.getTime()) ? parsedDate : new Date();
    const dateLabel = validDate.toLocaleDateString(localeForLang(lang), {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const hasRealDesc = desc.length >= 30;
    const detectText = hasRealDesc ? `${title} ${desc}` : title;
    if (!hasRealDesc) {
      desc = fallbackSummaryForLang(lang, sourceName, dateLabel);
    }

    items.push({
      title: title.slice(0, 200),
      summary: desc.slice(0, 420),
      sourceName: sourceName.slice(0, 90),
      sourceUrl,
      category: detectCategoryFromText(detectText),
      region: detectRegionFromText(detectText, fallbackRegion),
      readMinutes: Math.max(2, Math.min(6, Math.ceil(title.length / 45))),
      publishedAt: validDate.toISOString(),
      isCritical: CRITICAL_KEYWORDS.test(title),
    });
  }
  return items;
}

function googleNewsLocale(lang: Lang): { hl: string; gl: string; ceid: string } {
  if (lang === "en") return { hl: "en", gl: "NG", ceid: "NG:en" };
  if (lang === "de") return { hl: "de", gl: "DE", ceid: "DE:de" };
  if (lang === "es") return { hl: "es", gl: "ES", ceid: "ES:es" };
  return { hl: "fr", gl: "FR", ceid: "FR:fr" };
}

async function fetchGoogleNewsFallback(
  rssQuery: string,
  lang: Lang,
  fallbackRegion: string
): Promise<AggregatedArticle[]> {
  try {
    const { hl, gl, ceid } = googleNewsLocale(lang);
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(rssQuery)}&hl=${hl}&gl=${gl}&ceid=${ceid}`;
    const resp = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; BeninActu/1.0)" },
      signal: AbortSignal.timeout(7000),
    });
    if (!resp.ok) return [];
    const xml = await resp.text();
    return parseGoogleNewsXml(xml, fallbackRegion, lang);
  } catch {
    return [];
  }
}

export async function aggregateLiveNews(params: {
  language: Lang;
  region: string;
  category: string;
  query: string;
}): Promise<{ articles: AggregatedArticle[]; sources: Citation[]; generatedAt: string }> {
  const { language: lang, region, category, query } = params;
  const normalizedQuery = query.trim().toLowerCase();
  const cacheKey = `${lang}|${region}|${category}|${normalizedQuery}`;

  const cached = feedResultCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.payload;
  }

  // Direct feeds are FR/EN; DE & ES pair Google News native DE/ES queries with West African direct feeds
  const selectedFeeds = DIRECT_FEEDS.filter((f) => {
    if (lang === "en") return f.lang === "en" || f.isBeninDirect;
    if (lang === "de" || lang === "es") return f.isBeninDirect || f.name === "Africanews EN";
    return f.lang === "fr";
  });

  const googleQueries: Array<{ q: string; fallbackRegion: string }> = [];
  if (lang === "de") {
    googleQueries.push({
      q: `${query.trim() || "Benin OR Westafrika OR ECOWAS OR Togo OR Ghana OR Nigeria"} when:30d`.trim(),
      fallbackRegion: region === "all" ? "cedeao" : region,
    });
  } else if (lang === "es") {
    googleQueries.push({
      q: `${query.trim() || "Benín OR \"África Occidental\" OR CEDEAO OR Senegal OR Ghana OR Nigeria"} when:30d`.trim(),
      fallbackRegion: region === "all" ? "cedeao" : region,
    });
  } else if (normalizedQuery) {
    googleQueries.push({
      q: `${query.trim()} ${region !== "all" ? region : "Bénin OR CEDEAO OR West Africa"}`,
      fallbackRegion: region,
    });
  } else if (region !== "all" && ["togo", "ghana", "cote-divoire", "nigeria", "senegal", "cedeao"].includes(region)) {
    const regionTerms: Record<string, string> = {
      togo: "Togo Lomé",
      ghana: "Ghana Accra",
      "cote-divoire": "\"Côte d'Ivoire\" Abidjan",
      nigeria: "Nigeria Lagos",
      senegal: "Sénégal Dakar",
      cedeao: "CEDEAO OR ECOWAS",
    };
    googleQueries.push({
      q: `${regionTerms[region]}${category !== "all" ? ` ${category}` : ""} when:14d`,
      fallbackRegion: region,
    });
  }

  const [directBatches, googleBatches] = await Promise.all([
    Promise.allSettled(selectedFeeds.map((def) => fetchDirectFeed(def))),
    Promise.allSettled(
      googleQueries.map((gq) => fetchGoogleNewsFallback(gq.q, lang, gq.fallbackRegion))
    ),
  ]);

  const directItems: AggregatedArticle[] = [];
  for (const b of directBatches) {
    if (b.status === "fulfilled") directItems.push(...b.value);
  }
  const googleItems: AggregatedArticle[] = [];
  for (const b of googleBatches) {
    if (b.status === "fulfilled") googleItems.push(...b.value);
  }

  const byNewest = (a: AggregatedArticle, b: AggregatedArticle) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

  const matchesFilters = (art: AggregatedArticle) => {
    if (region !== "all" && art.region !== region) return false;
    if (category !== "all" && art.category !== category) return false;
    if (normalizedQuery) {
      const hay = `${art.title} ${art.summary} ${art.sourceName}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) return false;
    }
    return true;
  };

  const seenTitles = new Set<string>();
  const dedupe = (list: AggregatedArticle[]) => {
    const out: AggregatedArticle[] = [];
    for (const art of list) {
      const key = art.title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "")
        .slice(0, 40);
      if (!key || seenTitles.has(key)) continue;
      seenTitles.add(key);
      out.push(art);
    }
    return out;
  };

  const filteredDirect = dedupe(directItems.filter(matchesFilters).sort(byNewest));
  const filteredGoogle = dedupe(googleItems.filter(matchesFilters).sort(byNewest));

  const pickDiverse = (list: AggregatedArticle[], limit: number, maxPerSource: number) => {
    const counts = new Map<string, number>();
    const out: AggregatedArticle[] = [];
    for (const item of list) {
      const c = counts.get(item.sourceName) ?? 0;
      if (c >= maxPerSource) continue;
      counts.set(item.sourceName, c + 1);
      out.push(item);
      if (out.length >= limit) break;
    }
    return out;
  };

  let selected: AggregatedArticle[] = [];
  if (region === "all" && category === "all" && !normalizedQuery) {
    if (lang === "de" || lang === "es") {
      selected = [
        ...filteredGoogle.slice(0, 10),
        ...pickDiverse(filteredDirect, 10, 2),
      ].sort(byNewest);
    } else {
      const beninDirect = filteredDirect.filter((a) => a.region === "benin");
      const subRegionDirect = filteredDirect.filter((a) => a.region !== "benin");
      selected = [
        ...pickDiverse(beninDirect, 12, 3),
        ...pickDiverse(subRegionDirect, 10, 2),
      ].sort(byNewest);
    }
  } else {
    selected = [...filteredDirect, ...filteredGoogle].sort(byNewest).slice(0, 20);
  }

  if (selected.length < 4 && googleQueries.length === 0) {
    const fallbackQ = `${
      region !== "all" ? region : "Bénin OR CEDEAO"
    }${category !== "all" ? ` ${category}` : ""} ${query.trim()} when:14d`.trim();
    const extra = await fetchGoogleNewsFallback(
      fallbackQ,
      lang,
      region === "all" ? "benin" : region
    );
    selected = dedupe([...selected, ...extra]).sort(byNewest).slice(0, 20);
  }

  // Enrich missing images from verified publisher og:image tags in parallel
  const enrichTargets = selected.filter((a) => !a.imageUrl && isAllowedPublisherUrl(a.sourceUrl));
  if (enrichTargets.length > 0) {
    await Promise.allSettled(
      enrichTargets.slice(0, 16).map(async (art) => {
        const og = await fetchOgImage(art.sourceUrl);
        if (og) art.imageUrl = og;
      })
    );
  }

  const payload = {
    articles: selected,
    sources: selected.map((a) => ({ url: a.sourceUrl, title: a.sourceName })),
    generatedAt: new Date().toISOString(),
  };

  if (selected.length > 0) {
    feedResultCache.set(cacheKey, {
      expiresAt: Date.now() + FEED_CACHE_TTL_MS,
      payload,
    });
  }

  return payload;
}

export async function aggregateLiveVideos(): Promise<{
  videos: LiveVideoItem[];
  generatedAt: string;
}> {
  if (videoCache && videoCache.expiresAt > Date.now()) {
    return { videos: videoCache.videos, generatedAt: videoCache.generatedAt };
  }

  const batches = await Promise.allSettled(
    YOUTUBE_FEEDS.map(async (def) => {
      try {
        const resp = await fetch(
          `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(def.channelId)}`,
          {
            headers: { "User-Agent": "Mozilla/5.0 (compatible; BeninActu/1.0)" },
            signal: AbortSignal.timeout(6500),
          }
        );
        if (!resp.ok) return [];
        const xml = await resp.text();
        const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
        const out: LiveVideoItem[] = [];

        for (const entry of entries.slice(0, 10)) {
          const videoId = entry.match(/<yt:videoId>([A-Za-z0-9_-]{6,20})<\/yt:videoId>/)?.[1];
          const rawTitle = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "";
          const rawLink = entry.match(/<link[^>]+href=["']([^"']+)["']/)?.[1] ?? "";
          const rawDate = entry.match(/<published>([^<]+)<\/published>/)?.[1] ?? "";
          const title = decodeXmlEntities(rawTitle);
          if (!videoId || !title) continue;

          if (def.filterWestAfrica && !WEST_AFRICA_KEYWORDS.test(title)) {
            continue;
          }

          const isShort = rawLink.includes("/shorts/") || /#shorts?\b/i.test(title);
          const watchUrl = isShort
            ? `https://www.youtube.com/shorts/${videoId}`
            : `https://www.youtube.com/watch?v=${videoId}`;

          out.push({
            id: `yt_${videoId}`,
            videoId,
            title: title.slice(0, 160),
            channelName: def.name,
            thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
            watchUrl,
            embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
            publishedAt: rawDate || new Date().toISOString(),
            isShort,
            region: detectRegionFromText(title, def.defaultRegion),
          });
        }
        return out;
      } catch {
        return [];
      }
    })
  );

  const seen = new Set<string>();
  const all: LiveVideoItem[] = [];
  for (const b of batches) {
    if (b.status !== "fulfilled") continue;
    for (const v of b.value) {
      if (seen.has(v.videoId)) continue;
      seen.add(v.videoId);
      all.push(v);
    }
  }

  all.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  // Guarantee a lively mix of full videos and Shorts
  const fullVideos = all.filter((v) => !v.isShort).slice(0, 8);
  const shorts = all.filter((v) => v.isShort).slice(0, 8);
  const videos = [...fullVideos, ...shorts];

  const generatedAt = new Date().toISOString();
  if (videos.length > 0) {
    videoCache = { expiresAt: Date.now() + 5 * 60 * 1000, videos, generatedAt };
  }
  return { videos, generatedAt };
}

export async function aggregateLiveEvents(lang: Lang): Promise<{
  events: LiveEventItem[];
  generatedAt: string;
}> {
  const cached = eventsCache.get(lang);
  if (cached && cached.expiresAt > Date.now()) {
    return { events: cached.events, generatedAt: cached.generatedAt };
  }

  const featuredVodun: LiveEventItem = {
    id: "evt_vodun_days_2027",
    title:
      lang === "en"
        ? "Vodun Days 2027 — 4th International Edition"
        : lang === "de"
          ? "Vodun Days 2027 — 4. Internationale Ausgabe"
          : lang === "es"
            ? "Vodun Days 2027 — 4.ª Edición Internacional"
            : "Vodun Days 2027 — 4e édition internationale",
    summary:
      lang === "en"
        ? "Eight immersive days celebrating Vodun arts, heritage, sacred masquerades (Zangbéto, Egungun), the Tofâ revelation, and contemporary concerts on Ouidah's beach arena."
        : lang === "de"
          ? "Acht Tage voller Vodun-Kunst, Kulturerbe, traditioneller Maskentänze, der Tofâ-Enthüllung und Konzerte an der Strandarena von Ouidah."
          : lang === "es"
            ? "Ocho días inmersivos celebrando las artes vodún, el patrimonio, las máscaras sagradas, la revelación del Tofâ y conciertos en la playa de Ouidah."
            : "Huit jours immersifs célébrant les arts vodun, le patrimoine, les processions sacrées (Zangbéto, Egungun), la cérémonie du Tofâ et des concerts sur la plage de Ouidah.",
    dateLabel:
      lang === "en"
        ? "January 2 – 9, 2027"
        : lang === "de"
          ? "2. – 9. Januar 2027"
          : lang === "es"
            ? "2 – 9 de enero de 2027"
            : "2 – 9 janvier 2027",
    location: "Ouidah, Bénin",
    category: "culture",
    sourceName: "Vodun Days",
    sourceUrl: "https://vodundays.bj",
    featured: true,
  };

  const query =
    lang === "en"
      ? "(summit OR forum OR festival OR conference) (Benin OR Cotonou OR Abidjan OR Dakar OR Lagos OR Accra) 2027"
      : lang === "de"
        ? "(Gipfel OR Forum OR Festival OR Konferenz) (Benin OR Westafrika OR Dakar OR Abidjan OR Lagos) 2027"
        : lang === "es"
          ? "(cumbre OR foro OR festival OR conferencia) (Benín OR Dakar OR Abiyán OR Lagos OR Accra) 2027"
          : "(sommet OR forum OR festival OR salon OR conférence) (Bénin OR Cotonou OR Abidjan OR Dakar OR Lomé OR Accra) 2027";

  const fetched = await fetchGoogleNewsFallback(query, lang, "cedeao");
  const dynamicEvents: LiveEventItem[] = fetched
    .filter((a) => !/vodun days/i.test(a.title))
    .slice(0, 6)
    .map((a, idx) => ({
      id: `evt_dyn_${idx}_${a.title.slice(0, 12).replace(/[^a-zA-Z0-9]/g, "")}`,
      title: a.title,
      summary: a.summary,
      dateLabel: new Date(a.publishedAt).toLocaleDateString(localeForLang(lang), {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      location:
        a.region === "benin"
          ? "Bénin"
          : a.region === "senegal"
            ? "Dakar, Sénégal"
            : a.region === "cote-divoire"
              ? "Abidjan, Côte d'Ivoire"
              : a.region === "ghana"
                ? "Accra, Ghana"
                : a.region === "nigeria"
                  ? "Nigeria"
                  : a.region === "togo"
                    ? "Lomé, Togo"
                    : "Afrique de l'Ouest",
      category: a.category,
      sourceName: a.sourceName,
      sourceUrl: a.sourceUrl,
    }));

  const events = [featuredVodun, ...dynamicEvents];
  const generatedAt = new Date().toISOString();
  eventsCache.set(lang, { expiresAt: Date.now() + 10 * 60 * 1000, events, generatedAt });
  return { events, generatedAt };
}
