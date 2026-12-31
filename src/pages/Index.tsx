import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "next-themes";
import {
  Loader2,
  Moon,
  RefreshCw,
  Search,
  Sun,
  Globe,
  ArrowRight,
  Newspaper,
  Bookmark,
  Pause,
  Play,
} from "lucide-react";
import { Header } from "@/components/Header";
import { AmbientVideoBackground } from "@/components/AmbientVideoBackground";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleReaderModal } from "@/components/ArticleReaderModal";
import { CriticalSection } from "@/components/CriticalSection";
import { VideosSection } from "@/components/VideosSection";
import { EventsSection } from "@/components/EventsSection";
import { GovernmentsSection } from "@/components/GovernmentsSection";
import { RadarSection } from "@/components/RadarSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import {
  useLanguage,
  categoryLabelsByLang,
  regionLabelsByLang,
  type Lang,
} from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import { editorialImages } from "@/lib/images";
import {
  fetchLiveNewsFromApi,
  subscribeToPublicArticles,
  type LiveArticle,
} from "@/lib/newsService";

const REGIONS = ["all", "benin", "togo", "nigeria", "ghana", "cote-divoire", "senegal", "cedeao"];
const CATEGORIES = ["all", "politique", "economie", "societe", "culture", "technologie", "sante", "sport"];
const LANG_OPTIONS: Array<{ code: Lang; label: string }> = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "es", label: "ES" },
];
const BOOKMARKS_KEY = "beninactu_saved_articles";
const AUTO_REFRESH_MS = 10 * 60 * 1000;

function readLocalBookmarks(): LiveArticle[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const Index = () => {
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();

  const [articles, setArticles] = useState<LiveArticle[]>([]);
  const [savedArticles, setSavedArticles] = useState<LiveArticle[]>(() =>
    readLocalBookmarks()
  );
  const [activeArticle, setActiveArticle] = useState<LiveArticle | null>(null);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [region, setRegion] = useState("all");
  const [category, setCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [fetchingLive, setFetchingLive] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [ambientPlaying, setAmbientPlaying] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    return true;
  });
  const hasFetchedLangRef = useRef<string>("");

  const handleFetchLive = useCallback(
    async (opts?: { region?: string; category?: string; query?: string; quiet?: boolean }) => {
      const targetRegion = opts?.region ?? region;
      const targetCategory = opts?.category ?? category;
      const targetQuery = opts?.query ?? searchQuery;
      setFetchingLive(true);
      try {
        const result = await fetchLiveNewsFromApi({
          language: lang,
          region: targetRegion,
          category: targetCategory,
          query: targetQuery,
        });
        setArticles(result.articles);
        setLastUpdated(
          new Date(result.generatedAt).toLocaleTimeString(
            lang === "en" ? "en-US" : lang === "de" ? "de-DE" : lang === "es" ? "es-ES" : "fr-FR",
            { hour: "2-digit", minute: "2-digit" }
          )
        );
      } catch (err) {
        if (!opts?.quiet) {
          toast({
            title: t.errorGeneric,
            description: err instanceof Error ? err.message : t.errorGeneric,
            variant: "destructive",
          });
        }
      } finally {
        setFetchingLive(false);
      }
    },
    [lang, region, category, searchQuery, t.errorGeneric, toast]
  );

  useEffect(() => {
    const unsubscribe = subscribeToPublicArticles((rows) => {
      if (rows.length > 0) {
        setArticles((prev) => (prev.length === 0 ? rows : prev));
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (hasFetchedLangRef.current === lang) return;
    hasFetchedLangRef.current = lang;
    void handleFetchLive({ region: "all", category: "all", query: "", quiet: false });
  }, [lang, handleFetchLive]);

  useEffect(() => {
    const id = window.setInterval(() => {
      void handleFetchLive({ quiet: true });
    }, AUTO_REFRESH_MS);
    return () => window.clearInterval(id);
  }, [handleFetchLive]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(savedArticles.slice(0, 50)));
    } catch {
      // ignore storage errors
    }
  }, [savedArticles]);

  const savedUrls = new Set(savedArticles.map((a) => a.sourceUrl));

  const handleToggleSave = (article: LiveArticle) => {
    const exists = savedUrls.has(article.sourceUrl);
    if (exists) {
      setSavedArticles((prev) => prev.filter((a) => a.sourceUrl !== article.sourceUrl));
      toast({ title: t.removedSaved });
    } else {
      setSavedArticles((prev) => [article, ...prev].slice(0, 50));
      toast({ title: t.savedArticle });
    }
  };

  const handleLanguageChange = (next: Lang) => {
    setRegion("all");
    setCategory("all");
    setSearchQuery("");
    setLang(next);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSavedOnly(false);
    void handleFetchLive();
  };

  const sourceList = showSavedOnly ? savedArticles : articles;
  const filteredArticles = showSavedOnly
    ? sourceList.filter((a) => {
        if (region !== "all" && a.region !== region) return false;
        if (category !== "all" && a.category !== category) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            a.title.toLowerCase().includes(q) ||
            a.summary.toLowerCase().includes(q) ||
            a.sourceName.toLowerCase().includes(q)
          );
        }
        return true;
      })
    : sourceList;

  const leadArticle = filteredArticles[0];
  const secondaryArticles = filteredArticles.slice(1);

  return (
    <div className="ambient-canvas flex flex-col min-h-screen w-full relative">
      <AmbientVideoBackground playing={ambientPlaying} />

      <div className="relative z-10 flex flex-col min-h-screen w-full">
        <Header />

        <main className="flex-1 w-full px-3 sm:px-6 lg:px-10 xl:px-14 pt-6 sm:pt-8 pb-20 space-y-14 sm:space-y-20">
        {/* Full-width Editorial Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 xl:col-span-5 glass-panel rounded-3xl p-7 sm:p-10 xl:p-12 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                <p className="text-xs font-medium text-primary">{t.heroKicker}</p>
                <div className="flex items-center gap-2">
                  {/* Language Switcher: FR / EN / DE / ES */}
                  <div
                    role="group"
                    aria-label="Language"
                    className="glass-panel-subtle p-0.5 rounded-xl inline-flex items-center"
                  >
                    <Globe className="w-3.5 h-3.5 text-muted-foreground ml-2 mr-1" />
                    {LANG_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => handleLanguageChange(opt.code)}
                        className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                          lang === opt.code
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Ambient Video Play/Pause */}
                  <button
                    type="button"
                    aria-label={ambientPlaying ? t.ambientPause : t.ambientPlay}
                    title={ambientPlaying ? t.ambientPause : t.ambientPlay}
                    onClick={() => setAmbientPlaying((prev) => !prev)}
                    className="glass-panel-subtle inline-flex items-center justify-center w-8 h-8 rounded-xl text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {ambientPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>

                  {/* Light/Dark Switch */}
                  <button
                    type="button"
                    aria-label={theme === "dark" ? t.themeLight : t.themeDark}
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="glass-panel-subtle inline-flex items-center justify-center w-8 h-8 rounded-xl text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-semibold tracking-tight leading-[1.06] text-foreground mb-5">
                {t.heroTitle}
              </h1>

              <p className="text-base leading-relaxed text-muted-foreground max-w-2xl">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("actualites");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("critique");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-xl glass-panel-subtle px-5 py-3 text-sm font-medium text-foreground hover:bg-muted/70 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.heroSecondaryCta}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 xl:col-span-7 glass-panel rounded-3xl overflow-hidden min-h-[300px] lg:min-h-[420px] relative">
            <img
              src={editorialImages.hero}
              alt="Cotonou, Bénin — Boulevard de la Marina"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex flex-col justify-end p-6 sm:p-10">
              <p className="text-xs text-white/80 mb-1.5">
                Cotonou · Porto-Novo · Lomé · Lagos · Accra · Abidjan · Dakar
              </p>
              <p className="font-display text-2xl sm:text-3xl font-medium text-white leading-snug max-w-xl">
                {lang === "en"
                  ? "Four languages, direct reading, live video & regional clarity."
                  : lang === "de"
                    ? "Vier Sprachen, Direktlektüre, Live-Videos und regionaler Überblick."
                    : lang === "es"
                      ? "Cuatro idiomas, lectura directa, vídeo en vivo y claridad regional."
                      : "Quatre langues, lecture directe, vidéos et regard régional."}
              </p>
            </div>
          </div>
        </section>

        {/* Full-Width Live News Feed */}
        <section id="actualites" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
                {t.latestSectionTitle}
              </h2>
              {lastUpdated && (
                <p className="text-xs text-muted-foreground tabular-nums mt-1">
                  {t.lastUpdated} {lastUpdated}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="h-10 w-60 sm:w-72 pl-10 pr-4 rounded-xl glass-panel-subtle text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </form>

              <button
                type="button"
                onClick={() => setShowSavedOnly((prev) => !prev)}
                className={`h-10 px-3.5 rounded-xl text-sm font-medium transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  showSavedOnly
                    ? "bg-primary text-primary-foreground"
                    : "glass-panel-subtle text-foreground hover:bg-muted/70"
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span className="tabular-nums">
                  {t.savedTabLabel}
                  {savedArticles.length > 0 ? ` (${savedArticles.length})` : ""}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowSavedOnly(false);
                  void handleFetchLive();
                }}
                disabled={fetchingLive}
                className="h-10 px-4 rounded-xl glass-panel-strong text-sm font-medium text-foreground hover:bg-muted/70 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                {fetchingLive ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.liveRefreshing}</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    <span>{t.liveRefresh}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Region & Category Filter Bar */}
          <div className="glass-panel-subtle rounded-2xl p-3.5 flex flex-col gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {REGIONS.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  disabled={fetchingLive}
                  onClick={() => {
                    setRegion(reg);
                    if (!showSavedOnly) {
                      void handleFetchLive({ region: reg, category, quiet: true });
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors disabled:opacity-60 ${
                    region === reg
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  {regionLabelsByLang[lang][reg]}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-2.5 border-t border-border/50">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  disabled={fetchingLive}
                  onClick={() => {
                    setCategory(cat);
                    if (!showSavedOnly) {
                      void handleFetchLive({ region, category: cat, quiet: true });
                    }
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors disabled:opacity-60 ${
                    category === cat
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  {categoryLabelsByLang[lang][cat]}
                </button>
              ))}
            </div>
          </div>

          {/* Explicit Filter / Request Loader Bar */}
          {fetchingLive && (
            <div
              role="status"
              aria-live="polite"
              className="glass-panel-strong rounded-2xl px-5 py-3.5 flex items-center gap-3 text-sm font-medium text-foreground"
            >
              <Loader2 className="w-4 h-4 animate-spin text-primary shrink-0" />
              <span>{t.filteringLoader}</span>
            </div>
          )}

          {/* Feed Body */}
          {fetchingLive && articles.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="glass-panel rounded-3xl overflow-hidden">
                  <div className="aspect-[16/10] bg-muted/50 animate-pulse" />
                  <div className="p-6 space-y-3">
                    <div className="h-3 w-24 rounded bg-muted/50 animate-pulse" />
                    <div className="h-6 w-full rounded bg-muted/60 animate-pulse" />
                    <div className="h-4 w-5/6 rounded bg-muted/40 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="glass-panel rounded-3xl px-6 py-16 text-center">
              <Newspaper className="w-9 h-9 mx-auto mb-4 text-muted-foreground/60" />
              <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                {t.noArticlesTitle}
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6 leading-relaxed">
                {t.noArticlesDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  setShowSavedOnly(false);
                  setRegion("all");
                  setCategory("all");
                  setSearchQuery("");
                  void handleFetchLive({ region: "all", category: "all", query: "" });
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <RefreshCw className="w-4 h-4" />
                <span>{t.loadLiveBtn}</span>
              </button>
            </div>
          ) : (
            <div
              className={`space-y-6 transition-opacity duration-200 ${
                fetchingLive ? "opacity-50 pointer-events-none" : "opacity-100"
              }`}
            >
              {leadArticle && (
                <ArticleCard
                  key={leadArticle.id}
                  article={leadArticle}
                  saved={savedUrls.has(leadArticle.sourceUrl)}
                  onToggleSave={handleToggleSave}
                  onReadArticle={setActiveArticle}
                  featured
                />
              )}

              {secondaryArticles.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {secondaryArticles.map((art) => (
                    <ArticleCard
                      key={art.id}
                      article={art}
                      saved={savedUrls.has(art.sourceUrl)}
                      onToggleSave={handleToggleSave}
                      onReadArticle={setActiveArticle}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Critical Cases & Major Alerts */}
        <CriticalSection articles={articles} onReadArticle={setActiveArticle} />

        {/* Live Videos & Shorts */}
        <VideosSection />

        {/* Upcoming Events */}
        <EventsSection />

        {/* West African Governments & Leaders */}
        <GovernmentsSection />

        {/* Regional Convergence Radar */}
        <RadarSection />

        {/* Free Newsletter backed by Firebase */}
        <NewsletterSection />
      </main>

      {/* Full-width Editorial Footer */}
      <footer className="w-full px-3 sm:px-6 lg:px-10 xl:px-14 pb-8">
        <div className="glass-panel w-full rounded-3xl px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-border/60">
            <div className="max-w-xl">
              <p className="font-display text-2xl font-semibold text-foreground mb-2">
                BéninActu
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.footerMission}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <Link to="/faq" className="hover:text-foreground transition-colors">
                {t.footerFaq}
              </Link>
              <Link to="/confidentialite" className="hover:text-foreground transition-colors">
                {t.footerPrivacy}
              </Link>
              <a
                href="mailto:contact@beninactu.com"
                className="hover:text-foreground transition-colors"
              >
                {t.footerContact}
              </a>
            </div>
          </div>
          <p className="pt-6 text-xs text-muted-foreground">{t.footerCopyright}</p>
        </div>
      </footer>

      {/* In-App Editorial Article Reader */}
      <ArticleReaderModal
        article={activeArticle}
        saved={activeArticle ? savedUrls.has(activeArticle.sourceUrl) : false}
        onClose={() => setActiveArticle(null)}
        onToggleSave={handleToggleSave}
      />
      </div>
    </div>
  );
};

export default Index;
