import { useState } from "react";
import { Bookmark, BookmarkCheck, BookOpen, ExternalLink } from "lucide-react";
import { useLanguage, categoryLabelsByLang, regionLabelsByLang } from "@/lib/i18n";
import { editorialImages } from "@/lib/images";
import type { LiveArticle } from "@/lib/newsService";

interface ArticleCardProps {
  article: LiveArticle;
  saved: boolean;
  onToggleSave: (article: LiveArticle) => void;
  onReadArticle: (article: LiveArticle) => void;
  featured?: boolean;
}

export const ArticleCard = ({
  article,
  saved,
  onToggleSave,
  onReadArticle,
  featured = false,
}: ArticleCardProps) => {
  const { lang, t } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);

  const catLabel = categoryLabelsByLang[lang][article.category] || article.category;
  const regLabel = regionLabelsByLang[lang][article.region] || article.region;
  const hasRealImage = Boolean(article.imageUrl && !imgFailed);
  const imageSrc = hasRealImage ? article.imageUrl! : editorialImages.unavailable;

  const formattedDate = article.publishedAt
    ? (() => {
        const d = new Date(article.publishedAt);
        if (Number.isNaN(d.getTime())) return null;
        return d.toLocaleDateString(
          lang === "en" ? "en-GB" : lang === "de" ? "de-DE" : lang === "es" ? "es-ES" : "fr-FR",
          { day: "numeric", month: "short" }
        );
      })()
    : null;

  const ImageBlock = (
    <div
      className={`relative overflow-hidden bg-muted/40 ${
        featured ? "h-72 lg:h-full w-full" : "aspect-[16/10] w-full"
      }`}
    >
      <img
        src={imageSrc}
        alt={hasRealImage ? article.title : t.imageUnavailable}
        referrerPolicy="no-referrer"
        loading={featured ? "eager" : "lazy"}
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      {!hasRealImage && (
        <span className="absolute bottom-3 left-3 text-[11px] font-medium text-stone-700 dark:text-stone-200 bg-white/80 dark:bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-md">
          {t.imageUnavailable}
        </span>
      )}
    </div>
  );

  if (featured) {
    return (
      <article
        role="button"
        tabIndex={0}
        onClick={() => onReadArticle(article)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onReadArticle(article);
          }
        }}
        className="glass-card-interactive group cursor-pointer rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        <div className="lg:col-span-7">{ImageBlock}</div>
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-4">
              {article.isCritical && (
                <>
                  <span className="font-semibold text-red-700 dark:text-red-400">
                    {t.criticalSeverityLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span className="font-medium text-primary">{catLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{regLabel}</span>
              {formattedDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formattedDate}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {article.readMinutes} {t.minRead}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl xl:text-4xl font-semibold leading-[1.14] text-foreground group-hover:text-primary transition-colors mb-4">
              {article.title}
            </h3>

            <p className="text-[15px] leading-relaxed text-muted-foreground mb-6">
              {article.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-border/60">
            <span className="text-xs text-muted-foreground truncate">
              {article.sourceName}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(article);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium hover:bg-muted/70 transition-colors whitespace-nowrap shrink-0"
              >
                {saved ? (
                  <>
                    <BookmarkCheck className="w-4 h-4 text-primary" />
                    <span>{t.savedArticle}</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" />
                    <span>{t.saveArticle}</span>
                  </>
                )}
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-medium text-primary-foreground whitespace-nowrap shrink-0">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t.readHere}</span>
              </span>

              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={t.readOriginal}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl glass-panel-subtle text-primary hover:bg-muted/70 transition-colors shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onReadArticle(article)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onReadArticle(article);
        }
      }}
      className="glass-card-interactive group cursor-pointer rounded-3xl overflow-hidden flex flex-col"
    >
      {ImageBlock}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-3">
            {article.isCritical && (
              <>
                <span className="font-semibold text-red-700 dark:text-red-400">
                  {t.criticalSeverityLabel}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span className="font-medium text-primary">{catLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{regLabel}</span>
            {formattedDate && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{formattedDate}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {article.readMinutes} {t.minRead}
            </span>
          </div>

          <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug text-foreground group-hover:text-primary transition-colors mb-2.5 line-clamp-2">
            {article.title}
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {article.summary}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-border/60">
          <span className="text-xs text-muted-foreground truncate">
            {article.sourceName}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label={saved ? t.savedArticle : t.saveArticle}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(article);
              }}
              className="inline-flex items-center justify-center w-8 h-8 rounded-xl hover:bg-muted/70 transition-colors"
            >
              {saved ? (
                <BookmarkCheck className="w-4 h-4 text-primary" />
              ) : (
                <Bookmark className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
            <span
              aria-label={t.readHere}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-primary/10 text-primary text-xs font-medium"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.readHere}</span>
            </span>
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={t.readOriginal}
              className="inline-flex items-center justify-center w-8 h-8 rounded-xl hover:bg-muted/70 text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
