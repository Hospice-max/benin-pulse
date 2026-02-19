import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Clock, Eye, Share2, BookmarkPlus, ExternalLink, Facebook, Twitter, MessageCircle, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArticleCard } from "@/components/ArticleCard";
import type { Article } from "@/components/ArticleCard";

const categoryColors: Record<string, string> = {
  politique: "bg-blue-600 text-white",
  economie: "bg-amber-600 text-white",
  sport: "bg-green-600 text-white",
  societe: "bg-purple-600 text-white",
  culture: "bg-pink-600 text-white",
  international: "bg-red-600 text-white",
  "sous-region": "bg-orange-600 text-white",
  sante: "bg-teal-600 text-white",
  technologie: "bg-indigo-600 text-white",
};

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diff < 60) return "À l'instant";
  if (diff < 3600) return `Il y a ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `Il y a ${Math.floor(diff / 3600)} h`;
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

const ArticlePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const [related, setRelated] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchArticle(id);
  }, [id]);

  const fetchArticle = async (articleId: string) => {
    setLoading(true);

    // Fetch article
    const { data } = await supabase
      .from("articles")
      .select("*")
      .eq("id", articleId)
      .single();

    if (data) {
      setArticle(data as Article);

      // Increment view count
      await supabase
        .from("articles")
        .update({ view_count: (data.view_count || 0) + 1 })
        .eq("id", articleId);

      // Fetch related articles
      const { data: relatedData } = await supabase
        .from("articles")
        .select("*")
        .eq("category", data.category)
        .neq("id", articleId)
        .order("published_at", { ascending: false })
        .limit(3);

      if (relatedData) setRelated(relatedData as Article[]);
    }

    setLoading(false);
  };

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <Skeleton className="h-8 w-24 mb-6" />
          <Skeleton className="h-64 w-full rounded-xl mb-6" />
          <Skeleton className="h-10 w-3/4 mb-4" />
          <Skeleton className="h-4 w-1/2 mb-8" />
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-semibold mb-4">Article introuvable</p>
          <Button onClick={() => navigate("/")}>Retour à l'accueil</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Back button */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/")}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux actualités
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article principal */}
          <article className="lg:col-span-2">
            {/* Catégorie + badges */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${categoryColors[article.category] || "bg-primary text-white"}`}>
                {article.category.toUpperCase()}
              </span>
              <span className="text-xs text-muted-foreground capitalize">{article.region}</span>
            </div>

            {/* Titre */}
            <h1 className="text-2xl sm:text-3xl font-bold leading-tight mb-4">
              {article.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
              <span className="font-medium text-foreground">{article.source_name}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {timeAgo(article.published_at)}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {article.view_count?.toLocaleString()} vues
              </span>
              <span className="flex items-center gap-1">
                <Share2 className="w-4 h-4" />
                {article.share_count} partages
              </span>
            </div>

            {/* Image principale */}
            {article.image_url && (
              <div className="rounded-xl overflow-hidden mb-6">
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="w-full max-h-80 object-cover"
                />
              </div>
            )}

            {/* Résumé / Contenu */}
            <div className="prose prose-neutral max-w-none mb-6">
              {article.summary && (
                <p className="text-lg text-muted-foreground leading-relaxed font-medium border-l-4 border-primary pl-4 mb-6">
                  {article.summary}
                </p>
              )}
              {article.content ? (
                <div className="text-base leading-relaxed whitespace-pre-wrap">{article.content}</div>
              ) : (
                <div className="bg-muted rounded-xl p-6 text-center">
                  <ExternalLink className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
                  <p className="text-muted-foreground mb-3">
                    Cet article est disponible en intégralité sur le site source.
                  </p>
                  <Button asChild>
                    <a href={article.source_url} target="_blank" rel="noopener noreferrer" className="gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Lire sur {article.source_name}
                    </a>
                  </Button>
                </div>
              )}
            </div>

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <Tag className="w-4 h-4 text-muted-foreground" />
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground px-3 py-1 rounded-full cursor-pointer transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Partage */}
            <div className="bg-muted rounded-xl p-4">
              <p className="text-sm font-semibold mb-3">Partager cet article</p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white gap-2"
                  onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(article.title + " " + shareUrl)}`, "_blank")}
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </Button>
                <Button
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
                  onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, "_blank")}
                >
                  <Facebook className="w-4 h-4" />
                  Facebook
                </Button>
                <Button
                  size="sm"
                  className="bg-sky-500 hover:bg-sky-600 text-white gap-2"
                  onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`, "_blank")}
                >
                  <Twitter className="w-4 h-4" />
                  Twitter/X
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-2"
                  onClick={() => navigator.clipboard?.writeText(shareUrl)}
                >
                  <BookmarkPlus className="w-4 h-4" />
                  Copier le lien
                </Button>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside>
            {related.length > 0 && (
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="font-bold text-sm uppercase tracking-wide mb-4">Articles similaires</h3>
                <div className="space-y-3">
                  {related.map((a) => (
                    <ArticleCard key={a.id} article={a} variant="compact" />
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
