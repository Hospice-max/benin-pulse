import { useEffect, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Check,
  ExternalLink,
  Loader2,
  Share2,
  X,
} from "lucide-react";
import { useLanguage, categoryLabelsByLang, regionLabelsByLang } from "@/lib/i18n";
import { editorialImages } from "@/lib/images";
import {
  fetchFullArticle,
  type FullArticleContent,
  type LiveArticle,
} from "@/lib/newsService";

interface ArticleReaderModalProps {
  article: LiveArticle | null;
  saved: boolean;
  onClose: () => void;
  onToggleSave: (article: LiveArticle) => void;
}

export const ArticleReaderModal = ({
  article,
  saved,
  onClose,
  onToggleSave,
}: ArticleReaderModalProps) => {
  const { lang, t } = useLanguage();
  const [content, setContent] = useState<FullArticleContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!article) return;
    setImgFailed(false);
    setContent(null);
    setLoading(true);
    let cancelled = false;

    fetchFullArticle(article)
      .then((data) => {
        if (!cancelled) setContent(data);
      })
      .catch(() => {
        if (!cancelled) {
          setContent({
            title: article.title,
            sourceName: article.sourceName,
            sourceUrl: article.sourceUrl,
            imageUrl: article.imageUrl,
            publishedAt: article.publishedAt,
            paragraphs: [],
            readable: false,
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelled = true;
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const displayImage =
    !imgFailed && (content?.imageUrl || article.imageUrl)
      ? content?.imageUrl || article.imageUrl
      : editorialImages.unavailable;
  const isUnavailable = displayImage === editorialImages.unavailable;

  const catLabel = categoryLabelsByLang[lang][article.category] || article.category;
  const regLabel = regionLabelsByLang[lang][article.region] || article.region;
  const dateRaw = content?.publishedAt || article.publishedAt;
  const dateLabel = dateRaw
    ? (() => {
        const d = new Date(dateRaw);
        if (Number.isNaN(d.getTime())) return null;
        return d.toLocaleDateString(
          lang === "en" ? "en-GB" : lang === "de" ? "de-DE" : lang === "es" ? "es-ES" : "fr-FR",
          { day: "numeric", month: "long", year: "numeric" }
        );
      })()
    : null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(article.sourceUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="glass-panel-strong relative w-full max-w-4xl rounded-3xl overflow-hidden my-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Reader Toolbar */}
        <div className="sticky top-0 z-10 glass-panel-strong border-b border-border/60 px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground min-w-0">
            <span className="font-medium text-primary truncate">{article.sourceName}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{catLabel}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{regLabel}</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(article)}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-foreground hover:bg-muted/70 transition-colors whitespace-nowrap"
            >
              {saved ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-primary" />
                  <span className="hidden sm:inline">{t.savedArticle}</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.saveArticle}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-foreground hover:bg-muted/70 transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-primary" />
                  <span className="hidden sm:inline">{t.readerCopied}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span className="hidden sm:inline">{t.readerShare}</span>
                </>
              )}
            </button>

            <button
              type="button"
              aria-label={t.readerClose}
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-muted/60 hover:bg-muted text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full bg-muted/40 overflow-hidden">
          <img
            src={displayImage}
            alt={isUnavailable ? t.imageUnavailable : article.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
          {isUnavailable && (
            <div className="absolute bottom-3 left-5 text-xs font-medium text-stone-700 dark:text-stone-200 bg-white/80 dark:bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-md">
              {t.imageUnavailable}
            </div>
          )}
        </div>

        {/* Reading Prose Column */}
        <article className="px-6 sm:px-10 md:px-14 py-8 sm:py-10">
          <div className="max-w-[68ch] mx-auto space-y-6">
            <header className="space-y-4 pb-6 border-b border-border/60">
              <h2 className="font-display text-2xl sm:text-4xl font-semibold leading-[1.16] tracking-tight text-foreground">
                {content?.title || article.title}
              </h2>

              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                {content?.author && (
                  <>
                    <span>
                      {t.readerBy} <strong className="font-medium text-foreground">{content.author}</strong>
                    </span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                {dateLabel && <span>{dateLabel}</span>}
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {article.readMinutes} {t.minRead}
                </span>
              </div>
            </header>

            {loading ? (
              <div className="py-10 space-y-4">
                <div className="inline-flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  <span>{t.readerLoading}</span>
                </div>
                <div className="space-y-3 pt-2">
                  <div className="h-4 w-full rounded bg-muted/60 animate-pulse" />
                  <div className="h-4 w-11/12 rounded bg-muted/60 animate-pulse" />
                  <div className="h-4 w-5/6 rounded bg-muted/50 animate-pulse" />
                  <div className="h-4 w-full rounded bg-muted/50 animate-pulse" />
                </div>
              </div>
            ) : content?.readable && content.paragraphs.length > 0 ? (
              <div className="space-y-5 text-[16px] sm:text-[17px] leading-[1.8] text-foreground/90">
                {content.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:text-primary"
                        : ""
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                <p className="text-[17px] leading-[1.75] text-foreground/90">
                  {article.summary}
                </p>
                <p className="glass-panel-subtle rounded-2xl p-4 text-sm text-muted-foreground leading-relaxed">
                  {t.readerFallbackNote}
                </p>
              </div>
            )}

            <footer className="pt-6 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-muted-foreground">{article.sourceName}</span>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <span>{t.readOriginal}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
};
