import { useEffect, useState } from "react";
import { Calendar, ExternalLink, Loader2, MapPin } from "lucide-react";
import { useLanguage, categoryLabelsByLang } from "@/lib/i18n";
import { fetchLiveEvents, type LiveEventItem } from "@/lib/newsService";

export const EventsSection = () => {
  const { lang, t } = useLanguage();
  const [events, setEvents] = useState<LiveEventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchLiveEvents(lang)
      .then((res) => {
        if (!cancelled) setEvents(res.events);
      })
      .catch(() => {
        if (!cancelled) setEvents([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const featured = events.find((e) => e.featured) || events[0];
  const others = events.filter((e) => e.id !== featured?.id);

  return (
    <section id="evenements" className="scroll-mt-24 space-y-6">
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-medium text-accent-gold">{t.eventsKicker}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          {t.eventsTitle}
        </h2>
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          {t.eventsSubtitle}
        </p>
      </div>

      {loading ? (
        <div className="glass-panel rounded-3xl p-10 flex items-center justify-center gap-3 text-sm text-muted-foreground">
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
          <span>{t.liveRefreshing}</span>
        </div>
      ) : events.length === 0 ? null : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          {/* Featured Highlight Event (Vodun Days 2027) */}
          {featured && (
            <article className="xl:col-span-5 glass-panel rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-6 bg-gradient-to-br from-amber-500/[0.08] via-transparent to-emerald-600/[0.06]">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-accent-gold">
                  {t.eventsFeaturedLabel}
                </p>
                <h3 className="font-display text-3xl font-semibold leading-tight text-foreground">
                  {featured.title}
                </h3>
                <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/85">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{featured.dateLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-accent-gold" />
                    <span>{featured.location}</span>
                  </span>
                </div>
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  {featured.summary}
                </p>
              </div>

              <div className="pt-5 border-t border-border/60 flex items-center justify-between gap-4">
                <span className="text-xs text-muted-foreground">{featured.sourceName}</span>
                <a
                  href={featured.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <span>{t.eventsOpenBtn}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </article>
          )}

          {/* Upcoming Regional Events Timeline */}
          <div className="xl:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 divide-y divide-border/60">
            {others.map((ev, idx) => (
              <div
                key={ev.id}
                className={`${idx === 0 ? "pb-5" : idx === others.length - 1 ? "pt-5" : "py-5"} flex flex-col sm:flex-row sm:items-start justify-between gap-4`}
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-medium text-primary tabular-nums">{ev.dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ev.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{categoryLabelsByLang[lang][ev.category] || ev.category}</span>
                  </div>
                  <h4 className="font-display text-lg font-semibold leading-snug text-foreground">
                    {ev.title}
                  </h4>
                  <p className="text-sm text-muted-foreground line-clamp-2">{ev.summary}</p>
                </div>

                <a
                  href={ev.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl glass-panel-subtle px-3.5 py-2 text-xs font-medium text-primary hover:bg-muted/60 transition-colors whitespace-nowrap shrink-0 self-start"
                >
                  <span>{t.eventsOpenBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
