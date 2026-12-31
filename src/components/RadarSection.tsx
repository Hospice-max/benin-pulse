import { Lock, Search } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const suggestedTopicsByLang = {
  fr: [
    "Corridor économique Cotonou – Lagos",
    "Prix de l'énergie et carburant en Afrique de l'Ouest",
    "Écosystème tech et paiements numériques UEMOA",
    "Sécurité et coopération transfrontalière CEDEAO",
  ],
  en: [
    "Cotonou – Lagos trade corridor",
    "Fuel and energy prices in West Africa",
    "Digital payments and startups in UEMOA",
    "Cross-border trade & ECOWAS cooperation",
  ],
  de: [
    "Wirtschaftskorridor Cotonou – Lagos",
    "Energie- und Kraftstoffpreise in Westafrika",
    "Digitale Zahlungen und Startups in der UEMOA",
    "Grenzüberschreitende Zusammenarbeit der ECOWAS",
  ],
  es: [
    "Corredor económico Cotonú – Lagos",
    "Precios de la energía y combustible en África Occidental",
    "Pagos digitales y startups en la UEMOA",
    "Cooperación transfronteriza en la CEDEAO",
  ],
};

export const RadarSection = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="radar" className="scroll-mt-24">
      <div className="glass-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-accent-gold mb-2">
              {t.radarKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground mb-3">
              {t.radarTitle}
            </h2>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {t.radarSubtitle}
            </p>
          </div>

          <div className="glass-panel-subtle rounded-2xl px-4 py-3.5 flex items-start gap-3 max-w-sm shrink-0">
            <Lock className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-foreground mb-0.5">
                {t.radarLockedTitle}
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {t.radarLockedDesc}
              </p>
            </div>
          </div>
        </div>

        <div
          aria-disabled="true"
          className="opacity-55 pointer-events-none select-none space-y-5"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                disabled
                readOnly
                value=""
                placeholder={t.radarPlaceholder}
                className="w-full h-12 pl-11 pr-4 rounded-xl bg-background/60 border border-border/80 text-sm text-foreground placeholder:text-muted-foreground cursor-not-allowed"
              />
            </div>
            <button
              type="button"
              disabled
              className="h-12 px-6 rounded-xl bg-muted text-muted-foreground text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-not-allowed"
            >
              <Lock className="w-4 h-4" />
              <span>{t.radarLockedBadge}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground/80">
              {t.radarSuggestedLabel}:
            </span>
            {suggestedTopicsByLang[lang].map((item) => (
              <span
                key={item}
                className="underline decoration-border underline-offset-4"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
