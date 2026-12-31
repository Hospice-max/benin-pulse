import { useEffect, useState } from "react";
import { ExternalLink, Loader2, Play, X } from "lucide-react";
import { useLanguage, regionLabelsByLang } from "@/lib/i18n";
import { fetchLiveVideos, type LiveVideoItem } from "@/lib/newsService";

export const VideosSection = () => {
  const { lang, t } = useLanguage();
  const [videos, setVideos] = useState<LiveVideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"all" | "video" | "short">("all");
  const [activeVideo, setActiveVideo] = useState<LiveVideoItem | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchLiveVideos()
      .then((res) => {
        if (!cancelled) setVideos(res.videos);
      })
      .catch(() => {
        if (!cancelled) setVideos([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideo]);

  const filtered = videos.filter((v) => {
    if (tab === "video") return !v.isShort;
    if (tab === "short") return v.isShort;
    return true;
  });

  const fullVideos = filtered.filter((v) => !v.isShort);
  const shorts = filtered.filter((v) => v.isShort);

  return (
    <section id="videos" className="scroll-mt-24 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium text-primary">{t.videosKicker}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            {t.videosTitle}
          </h2>
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            {t.videosSubtitle}
          </p>
        </div>

        <div className="glass-panel-subtle p-1 rounded-xl inline-flex items-center gap-1 self-start sm:self-auto shrink-0">
          {(["all", "video", "short"] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                tab === key
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {key === "all"
                ? t.videosTabAll
                : key === "video"
                  ? t.videosTabFull
                  : t.videosTabShorts}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="glass-panel rounded-3xl p-10 flex items-center justify-center gap-3 text-sm text-muted-foreground">
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
          <span>{t.liveRefreshing}</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel rounded-3xl p-10 text-center text-sm text-muted-foreground">
          {t.videosEmpty}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Full Broadcast Videos */}
          {fullVideos.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {fullVideos.map((vid) => {
                const dateLabel = new Date(vid.publishedAt).toLocaleDateString(
                  lang === "en" ? "en-GB" : lang === "de" ? "de-DE" : lang === "es" ? "es-ES" : "fr-FR",
                  { day: "numeric", month: "short" }
                );
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    className="group text-left glass-card-interactive rounded-2xl overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-video w-full bg-black/80 overflow-hidden">
                      <img
                        src={vid.thumbnailUrl}
                        alt={vid.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-white/90 text-stone-900 flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                      <h3 className="font-display text-base font-semibold leading-snug text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                        {vid.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium text-primary truncate">{vid.channelName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{regionLabelsByLang[lang][vid.region] || vid.region}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums shrink-0">{dateLabel}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Vertical Shorts Strip */}
          {shorts.length > 0 && (
            <div className="space-y-4">
              {tab === "all" && (
                <p className="text-xs font-medium text-muted-foreground">
                  {t.videosTabShorts} · Bénin Web TV, BBC Afrique, Africanews, France 24
                </p>
              )}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
                {shorts.map((vid) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    className="group relative aspect-[9/15] rounded-2xl overflow-hidden bg-black/80 text-left shadow-md hover:-translate-y-1 transition-transform duration-200"
                  >
                    <img
                      src={vid.thumbnailUrl}
                      alt={vid.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-white/95 bg-black/45 backdrop-blur-sm px-2 py-0.5 rounded-md">
                          {t.videosShortBadge}
                        </span>
                        <Play className="w-4 h-4 text-white fill-white drop-shadow" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-white leading-snug line-clamp-3">
                          {vid.title}
                        </p>
                        <p className="text-[11px] text-white/75 truncate">{vid.channelName}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Embedded YouTube Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className={`relative w-full ${
              activeVideo.isShort ? "max-w-sm" : "max-w-4xl"
            } rounded-3xl overflow-hidden glass-panel-strong shadow-2xl`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 flex items-center justify-between gap-4 border-b border-border/60">
              <div className="min-w-0">
                <p className="text-xs font-medium text-primary truncate">
                  {activeVideo.channelName}
                </p>
                <p className="text-sm font-medium text-foreground truncate">
                  {activeVideo.title}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeVideo.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-primary hover:bg-muted/60 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.videosOpenYoutube}</span>
                </a>
                <button
                  type="button"
                  aria-label={t.readerClose}
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-muted/60 hover:bg-muted text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className={`w-full bg-black ${
                activeVideo.isShort ? "aspect-[9/16]" : "aspect-video"
              }`}
            >
              <iframe
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
