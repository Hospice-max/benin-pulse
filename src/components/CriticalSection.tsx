import { AlertTriangle, ArrowUpRight, BookOpen } from "lucide-react";
import { useLanguage, regionLabelsByLang, categoryLabelsByLang } from "@/lib/i18n";
import { editorialImages } from "@/lib/images";
import type { LiveArticle } from "@/lib/newsService";
import { useState } from "react";

interface CriticalSectionProps {
  articles: LiveArticle[];
  onReadArticle: (article: LiveArticle) => void;
}

const CriticalCardImage = ({
  src,
  alt,
  unavailableLabel,
}: {
  src?: string;
  alt: string;
  unavailableLabel: string;
}) => {
  const [failed, setFailed] = useState(false);
  const effectiveSrc = !failed && src ? src : editorialImages.unavailable;
  const isFallback = effectiveSrc === editorialImages.unavailable;
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted/40">
      <img
        src={effectiveSrc}
        alt={isFallback ? unavailableLabel : alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      {isFallback && (
        <span className="absolute bottom-2 left-2 text-[11px] font-medium text-stone-700 dark:text-stone-200 bg-white/80 dark:bg-black/55 backdrop-blur-sm px-2 py-0.5 rounded">
          {unavailableLabel}
        </span>
      )}
    </div>
  );
};

export const CriticalSection = ({ articles, onReadArticle }: CriticalSectionProps) => {
  const { lang, t } = useLanguage();

  const criticalItems = articles.filter((a) => a.isCritical).slice(0, 6);

  return (
    <section id="critique" className="scroll-mt-24">
      <div className="rounded-3xl p-6 sm:p-8 lg:p-10 bg-red-500/[0.04] dark:bg-red-500/[0.07] border border-red-500/20 dark:border-red-400/20 backdrop-blur-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-8 border-b border-red-500/15">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-red-700 dark:text-red-400">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{t.criticalKicker}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
              {t.criticalTitle}
            </h2>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              {t.criticalSubtitle}
            </p>
          </div>
          {criticalItems.length > 0 && (
            <p className="text-xs font-medium text-red-700 dark:text-red-400 tabular-nums shrink-0">
              {criticalItems.length} {t.criticalSeverityLabel.toLowerCase()}
            </p>
          )}
        </div>

        {criticalItems.length === 0 ? (
          <p className="py-6 text-sm text-muted-foreground">{t.criticalEmpty}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {criticalItems.map((item, idx) => {
              const regLabel = regionLabelsByLang[lang][item.region] || item.region;
              const catLabel = categoryLabelsByLang[lang][item.category] || item.category;
              const dateLabel = item.publishedAt
                ? new Date(item.publishedAt).toLocaleDateString(
                    lang === "en" ? "en-GB" : lang === "de" ? "de-DE" : lang === "es" ? "es-ES" : "fr-FR",
                    { day: "numeric", month: "short" }
                  )
                : null;

              return (
                <article
                  key={item.id}
                  onClick={() => onReadArticle(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onReadArticle(item);
                    }
                  }}
                  className="group cursor-pointer glass-card-interactive rounded-2xl p-5 flex flex-col gap-4"
                >
                  <CriticalCardImage
                    src={item.imageUrl}
                    alt={item.title}
                    unavailableLabel={t.imageUnavailable}
                  />

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-semibold text-red-700 dark:text-red-400 tabular-nums">
                          0{idx + 1}. {t.criticalSeverityLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{regLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{catLabel}</span>
                        {dateLabel && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{dateLabel}</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-semibold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {item.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-border/50 flex items-center justify-between gap-3 text-xs">
                      <span className="text-muted-foreground truncate">{item.sourceName}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-primary shrink-0">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{t.readHere}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
