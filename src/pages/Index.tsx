import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/Header";
import { NewsTicker } from "@/components/NewsTicker";
import { ArticleCard } from "@/components/ArticleCard";
import { TrendingWidget } from "@/components/TrendingWidget";
import { FiltersBar } from "@/components/FiltersBar";
import { NewsletterWidget, SourcesWidget } from "@/components/Widgets";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Article } from "@/components/ArticleCard";

interface TrendingKeyword {
  id: string;
  keyword: string;
  count: number;
  category?: string;
}

interface NewsSource {
  name: string;
  region: string;
  article_count: number;
}

const Index = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [trendingKeywords, setTrendingKeywords] = useState<TrendingKeyword[]>([]);
  const [sources, setSources] = useState<NewsSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeRegion, setActiveRegion] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(0);
  const PAGE_SIZE = 9;

  useEffect(() => {
    fetchArticles();
    fetchTrending();
    fetchSources();
  }, [activeCategory, activeRegion, sortBy, searchQuery]);

  const fetchArticles = async () => {
    setLoading(true);
    setPage(0);

    let query = supabase.from("articles").select("*");

    if (activeCategory !== "all") {
      query = query.eq("category", activeCategory as "politique" | "economie" | "sport" | "societe" | "culture" | "international" | "sous-region" | "sante" | "technologie");
    }
    if (activeRegion !== "all") {
      query = query.eq("region", activeRegion as "benin" | "togo" | "nigeria" | "ghana" | "cote-divoire" | "senegal" | "burkina-faso" | "mali" | "niger" | "autres");
    }
    if (searchQuery) {
      query = query.or(`title.ilike.%${searchQuery}%,summary.ilike.%${searchQuery}%`);
    }

    if (sortBy === "views") query = query.order("view_count", { ascending: false });
    else if (sortBy === "shares") query = query.order("share_count", { ascending: false });
    else query = query.order("published_at", { ascending: false });

    query = query.limit(50);

    const { data, error } = await query;
    if (!error && data) setArticles(data as Article[]);
    setLoading(false);
  };

  const fetchTrending = async () => {
    const { data } = await supabase
      .from("trending_keywords")
      .select("*")
      .eq("date", new Date().toISOString().split("T")[0])
      .order("count", { ascending: false })
      .limit(10);
    if (data) setTrendingKeywords(data);
  };

  const fetchSources = async () => {
    const { data } = await supabase
      .from("news_sources")
      .select("name, region, article_count")
      .eq("is_active", true)
      .limit(8);
    if (data) setSources(data);
  };

  const featuredArticles = articles.filter((a) => a.is_featured);
  const regularArticles = articles.filter((a) => !a.is_featured);
  const visibleArticles = regularArticles.slice(0, (page + 1) * PAGE_SIZE);

  const ArticleSkeleton = () => (
    <div className="bg-card rounded-xl overflow-hidden border border-border">
      <Skeleton className="h-44 w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        onSearch={setSearchQuery}
      />

      {/* News Ticker */}
      <NewsTicker items={articles.slice(0, 8).map((a) => ({ title: a.title, category: a.category }))} />

      {/* Main content */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Articles (3/4) */}
          <div className="lg:col-span-3">
            {/* À la une */}
            {featuredArticles.length > 0 && !loading && (
              <section className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1 h-6 bg-primary rounded-full" />
                  <h2 className="text-lg font-bold uppercase tracking-wide">À la Une</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {featuredArticles.slice(0, 1).map((article) => (
                    <div key={article.id} className="sm:col-span-2">
                      <ArticleCard article={article} variant="featured" />
                    </div>
                  ))}
                  <div className="space-y-4">
                    {featuredArticles.slice(1, 3).map((article) => (
                      <ArticleCard key={article.id} article={article} variant="compact" />
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Filtres */}
            <FiltersBar
              activeRegion={activeRegion}
              activeSortBy={sortBy}
              onRegionChange={setActiveRegion}
              onSortChange={setSortBy}
              totalArticles={articles.length}
            />

            {/* Grille d'articles */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-accent-red rounded-full" />
                <h2 className="text-lg font-bold uppercase tracking-wide">
                  {searchQuery ? `Résultats pour "${searchQuery}"` : "Dernières actualités"}
                </h2>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {Array.from({ length: 6 }).map((_, i) => <ArticleSkeleton key={i} />)}
                </div>
              ) : regularArticles.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <RefreshCw className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p className="font-medium">Aucun article trouvé</p>
                  <p className="text-sm mt-1">Essayez de modifier vos filtres</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {visibleArticles.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                  </div>
                  {visibleArticles.length < regularArticles.length && (
                    <div className="text-center mt-8">
                      <Button
                        variant="outline"
                        onClick={() => setPage((p) => p + 1)}
                        className="gap-2"
                      >
                        <ChevronDown className="w-4 h-4" />
                        Voir plus d'articles
                      </Button>
                    </div>
                  )}
                </>
              )}
            </section>
          </div>

          {/* Sidebar (1/4) */}
          <aside className="space-y-5">
            <TrendingWidget keywords={trendingKeywords} />
            <NewsletterWidget />
            <SourcesWidget sources={sources} />
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 bg-foreground text-background">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            <div>
              <h4 className="font-bold text-lg mb-2">
                <span className="text-primary">Bénin</span>
                <span className="text-accent-red">Actu</span>
              </h4>
              <p className="text-background/70 text-sm">
                Plateforme d'agrégation d'actualités du Bénin et de l'Afrique de l'Ouest.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-2 text-sm uppercase tracking-wide">Catégories</h5>
              <div className="grid grid-cols-2 gap-1 text-sm text-background/70">
                {["Politique", "Économie", "Sport", "Société", "Culture", "International"].map((c) => (
                  <span key={c} className="hover:text-background cursor-pointer">{c}</span>
                ))}
              </div>
            </div>
            <div>
              <h5 className="font-semibold mb-2 text-sm uppercase tracking-wide">À propos</h5>
              <div className="space-y-1 text-sm text-background/70">
                <p className="hover:text-background cursor-pointer">Contact</p>
                <p className="hover:text-background cursor-pointer">Politique de confidentialité</p>
                <p className="hover:text-background cursor-pointer">Mentions légales</p>
              </div>
            </div>
          </div>
          <div className="border-t border-background/20 pt-4 text-center text-xs text-background/50">
            © 2025 BéninActu. Toutes les actualités sont agrégées depuis leurs sources originales.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
