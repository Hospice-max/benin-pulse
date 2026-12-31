import type { Lang, LiveArticle } from "./newsAggregator.ts";

const BREVO_API_BASE = "https://api.brevo.com/v3";
const REQUEST_TIMEOUT_MS = 8000;

export interface NewsletterInput {
  email: string;
  name?: string;
  language: Lang;
  frequency: "daily" | "weekly";
  regions: string[];
}

export interface BrevoResult {
  configured: boolean;
  contactSynced: boolean;
  emailSent: boolean;
  errorCode?: string;
}

export function isBrevoConfigured(): boolean {
  const key = process.env.BREVO_API_KEY?.trim();
  const sender = process.env.BREVO_SENDER_EMAIL?.trim();
  return Boolean(key && sender && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender));
}

function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n\0\t]+/g, " ").trim();
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeEmailLink(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:") return parsed.toString();
  } catch {
    // ignore invalid URL
  }
  return "https://www.rfi.fr/fr/afrique/";
}

const copyByLang: Record<
  Lang,
  {
    subject: string;
    greeting: (name?: string) => string;
    intro: (freq: "daily" | "weekly") => string;
    digestHeading: string;
    prefsLabel: string;
    freqDaily: string;
    freqWeekly: string;
    regionsLabel: string;
    readArticle: string;
    footer: string;
  }
> = {
  fr: {
    subject: "Bienvenue sur BéninActu — votre inscription est confirmée",
    greeting: (name) => (name ? `Bonjour ${name},` : "Bonjour,"),
    intro: (freq) =>
      freq === "weekly"
        ? "Votre inscription à l'édition hebdomadaire de BéninActu est bien confirmée."
        : "Votre inscription à l'édition quotidienne de BéninActu est bien confirmée.",
    digestHeading: "À la une en ce moment",
    prefsLabel: "Fréquence choisie",
    freqDaily: "Quotidienne (matin)",
    freqWeekly: "Hebdomadaire",
    regionsLabel: "Zones suivies",
    readArticle: "Lire la source",
    footer:
      "Vous recevez cet email suite à votre inscription sur BéninActu. Pour vous désinscrire ou modifier vos préférences, répondez simplement à ce message.",
  },
  en: {
    subject: "Welcome to BéninActu — your subscription is confirmed",
    greeting: (name) => (name ? `Hello ${name},` : "Hello,"),
    intro: (freq) =>
      freq === "weekly"
        ? "Your subscription to the weekly BéninActu digest is confirmed."
        : "Your subscription to the daily BéninActu digest is confirmed.",
    digestHeading: "Top headlines right now",
    prefsLabel: "Selected frequency",
    freqDaily: "Daily (morning)",
    freqWeekly: "Weekly",
    regionsLabel: "Followed regions",
    readArticle: "Read source",
    footer:
      "You are receiving this email because you subscribed to BéninActu. Reply to this email anytime to update or cancel your subscription.",
  },
  de: {
    subject: "Willkommen bei BéninActu — Ihre Anmeldung ist bestätigt",
    greeting: (name) => (name ? `Guten Tag ${name},` : "Guten Tag,"),
    intro: (freq) =>
      freq === "weekly"
        ? "Ihre Anmeldung zur wöchentlichen Ausgabe von BéninActu ist bestätigt."
        : "Ihre Anmeldung zur täglichen Ausgabe von BéninActu ist bestätigt.",
    digestHeading: "Aktuelle Schlagzeilen",
    prefsLabel: "Gewählte Häufigkeit",
    freqDaily: "Täglich (morgens)",
    freqWeekly: "Wöchentlich",
    regionsLabel: "Ausgewählte Regionen",
    readArticle: "Quelle lesen",
    footer:
      "Sie erhalten diese E-Mail aufgrund Ihrer Anmeldung bei BéninActu. Antworten Sie jederzeit auf diese Nachricht, um Ihre Einstellungen zu ändern oder sich abzumelden.",
  },
  es: {
    subject: "Bienvenido a BéninActu — tu suscripción está confirmada",
    greeting: (name) => (name ? `Hola ${name},` : "Hola,"),
    intro: (freq) =>
      freq === "weekly"
        ? "Tu suscripción a la edición semanal de BéninActu está confirmada."
        : "Tu suscripción a la edición diaria de BéninActu está confirmada.",
    digestHeading: "Titulares destacados ahora mismo",
    prefsLabel: "Frecuencia elegida",
    freqDaily: "Diaria (mañana)",
    freqWeekly: "Semanal",
    regionsLabel: "Regiones seguidas",
    readArticle: "Leer fuente",
    footer:
      "Recibes este correo porque te suscribiste a BéninActu. Responde a este mensaje en cualquier momento para cambiar tus preferencias o darte de baja.",
  },
};

const regionDisplay: Record<string, string> = {
  benin: "Bénin",
  togo: "Togo",
  nigeria: "Nigeria",
  ghana: "Ghana",
  "cote-divoire": "Côte d'Ivoire",
  senegal: "Sénégal",
  cedeao: "CEDEAO",
};

function parseListIds(): number[] {
  const raw = process.env.BREVO_LIST_ID?.trim();
  if (!raw) return [];
  const parsed = Number.parseInt(raw, 10);
  return Number.isInteger(parsed) && parsed > 0 ? [parsed] : [];
}

async function brevoFetch(endpoint: string, body: Record<string, unknown>): Promise<Response> {
  const apiKey = process.env.BREVO_API_KEY?.trim() || "";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(`${BREVO_API_BASE}${endpoint}`, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function syncBrevoContact(input: NewsletterInput): Promise<boolean> {
  const listIds = parseListIds();
  const cleanName = input.name ? stripHeaderControls(input.name).slice(0, 80) : "";
  const formattedRegions = input.regions
    .map((r) => regionDisplay[r] || r)
    .join(", ");

  const fullAttributes: Record<string, string> = {
    LANGUAGE: input.language.toUpperCase(),
    FREQUENCY: input.frequency,
    REGIONS: formattedRegions,
  };
  if (cleanName) fullAttributes.FIRSTNAME = cleanName;

  const basePayload: Record<string, unknown> = {
    email: input.email,
    updateEnabled: true,
  };
  if (listIds.length > 0) basePayload.listIds = listIds;

  const res = await brevoFetch("/contacts", {
    ...basePayload,
    attributes: fullAttributes,
  });

  if (res.ok || res.status === 204) return true;

  // Fresh Brevo accounts may not yet define custom attributes (LANGUAGE/FREQUENCY/REGIONS).
  if (res.status === 400) {
    const fallbackAttributes: Record<string, string> = {};
    if (cleanName) fallbackAttributes.FIRSTNAME = cleanName;
    const retryPayload: Record<string, unknown> =
      Object.keys(fallbackAttributes).length > 0
        ? { ...basePayload, attributes: fallbackAttributes }
        : basePayload;
    const retry = await brevoFetch("/contacts", retryPayload);
    if (retry.ok || retry.status === 204) return true;
  }

  console.error("[brevo/contacts] status:", res.status);
  return false;
}

function buildWelcomeEmail(input: NewsletterInput, headlines: LiveArticle[]) {
  const copy = copyByLang[input.language];
  const cleanName = input.name ? stripHeaderControls(input.name).slice(0, 80) : undefined;
  const freqLabel = input.frequency === "weekly" ? copy.freqWeekly : copy.freqDaily;
  const regionsText = input.regions.map((r) => regionDisplay[r] || r).join(", ");
  const items = headlines.slice(0, 4);

  const htmlItems = items
    .map((art) => {
      const safeUrl = escapeHtml(safeEmailLink(art.sourceUrl));
      return `
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #e4eae6;">
            <div style="font-size:12px;color:#556b62;margin-bottom:4px;">${escapeHtml(art.sourceName)}</div>
            <div style="font-family:Georgia,serif;font-size:17px;line-height:1.35;color:#14241e;font-weight:600;margin-bottom:6px;">
              ${escapeHtml(art.title)}
            </div>
            <a href="${safeUrl}" style="font-size:13px;color:#16543d;text-decoration:none;font-weight:600;">
              ${escapeHtml(copy.readArticle)} &rarr;
            </a>
          </td>
        </tr>`;
    })
    .join("");

  const htmlContent = `<!doctype html>
<html lang="${input.language}">
  <body style="margin:0;padding:0;background:#f3f6f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#14241e;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:28px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border:1px solid #dfe7e2;border-radius:20px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px;background:#16543d;color:#ffffff;">
                <div style="font-family:Georgia,serif;font-size:26px;font-weight:600;letter-spacing:-0.02em;">BéninActu</div>
                <div style="font-size:12px;opacity:0.86;margin-top:4px;">Bénin &amp; Afrique de l'Ouest</div>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 32px;">
                <p style="font-size:16px;margin:0 0 12px 0;">${escapeHtml(copy.greeting(cleanName))}</p>
                <p style="font-size:15px;line-height:1.6;color:#31433b;margin:0 0 20px 0;">
                  ${escapeHtml(copy.intro(input.frequency))}
                </p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f5f8f6;border-radius:12px;padding:14px 18px;margin-bottom:24px;">
                  <tr>
                    <td style="font-size:13px;color:#31433b;line-height:1.7;">
                      <strong>${escapeHtml(copy.prefsLabel)} :</strong> ${escapeHtml(freqLabel)}<br />
                      <strong>${escapeHtml(copy.regionsLabel)} :</strong> ${escapeHtml(regionsText)}
                    </td>
                  </tr>
                </table>
                ${
                  items.length > 0
                    ? `<div style="font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#9b6c16;font-weight:600;margin-bottom:6px;">${escapeHtml(copy.digestHeading)}</div>
                       <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${htmlItems}</table>`
                    : ""
                }
                <p style="font-size:12px;line-height:1.6;color:#62756d;margin:24px 0 0 0;">
                  ${escapeHtml(copy.footer)}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const textLines = [
    "BéninActu",
    "",
    copy.greeting(cleanName),
    copy.intro(input.frequency),
    `${copy.prefsLabel}: ${freqLabel}`,
    `${copy.regionsLabel}: ${regionsText}`,
    "",
  ];
  if (items.length > 0) {
    textLines.push(copy.digestHeading);
    for (const art of items) {
      textLines.push(`- ${art.title} (${art.sourceName}) ${safeEmailLink(art.sourceUrl)}`);
    }
    textLines.push("");
  }
  textLines.push(copy.footer);

  return {
    subject: stripHeaderControls(copy.subject),
    htmlContent,
    textContent: textLines.join("\n"),
  };
}

async function sendWelcomeEmail(
  input: NewsletterInput,
  headlines: LiveArticle[]
): Promise<boolean> {
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim() || "";
  const senderName = stripHeaderControls(process.env.BREVO_SENDER_NAME?.trim() || "BéninActu").slice(0, 80);
  const recipientName = input.name ? stripHeaderControls(input.name).slice(0, 80) : undefined;
  const emailContent = buildWelcomeEmail(input, headlines);

  const toEntry: { email: string; name?: string } = { email: input.email };
  if (recipientName) toEntry.name = recipientName;

  const res = await brevoFetch("/smtp/email", {
    sender: { name: senderName, email: senderEmail },
    to: [toEntry],
    subject: emailContent.subject,
    htmlContent: emailContent.htmlContent,
    textContent: emailContent.textContent,
  });

  if (res.ok) return true;
  console.error("[brevo/email] status:", res.status);
  return false;
}

export async function registerAndWelcomeSubscriber(
  input: NewsletterInput,
  headlines: LiveArticle[]
): Promise<BrevoResult> {
  if (!isBrevoConfigured()) {
    return {
      configured: false,
      contactSynced: false,
      emailSent: false,
    };
  }

  let contactSynced = false;
  let emailSent = false;

  try {
    contactSynced = await syncBrevoContact(input);
  } catch (err) {
    console.error("[brevo/contacts] error:", err instanceof Error ? err.message : "unknown");
  }

  try {
    emailSent = await sendWelcomeEmail(input, headlines);
  } catch (err) {
    console.error("[brevo/email] error:", err instanceof Error ? err.message : "unknown");
  }

  return {
    configured: true,
    contactSynced,
    emailSent,
    errorCode: !contactSynced && !emailSent ? "BREVO_REQUEST_FAILED" : undefined,
  };
}
