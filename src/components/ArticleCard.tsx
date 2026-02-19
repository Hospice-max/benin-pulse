import { Clock, Eye, Share2, BookmarkPlus, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

export interface Article {
  id: string;
  title: string;
  summary?: string;
  content?: string;
  image_url?: string;
  source_name: string;
  source_url: string;
  category: string;
  region: string;
  tags?: string[];
  published_at: string;
  is_featured: boolean;
  view_count: number;
  share_count: number;
}

const categoryLabels: Record<string, string> = {
  politique: "Politique",
  economie: "Économie",
  sport: "Sport",
  societe: "Société",
  culture: "Culture",
  international: "International",
  "sous-region": "Sous-région",
  sante: "Santé",
  technologie: "Technologie",
};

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
  return `Il y a ${Math.floor(diff / 86400)} j`;
}

interface ArticleCardProps {
  article: Article;
  variant?: "featured" | "standard" | "compact";
}

export const ArticleCard = ({ article, variant = "standard" }: ArticleCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/article/${article.id}`);
  };

  if (variant === "featured") {
    return (
      <div
        className="article-card relative rounded-xl overflow-hidden cursor-pointer group h-80 sm:h-96"
        onClick={handleClick}
      >
        {/* Image de fond */}
        <img
          src={article.image_url || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800"}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${categoryColors[article.category] || "bg-primary text-white"}`}>
              {categoryLabels[article.category] || article.category}
            </span>
            {article.is_featured && (
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-accent-gold text-black badge-featured">
                ★ À la une
              </span>
            )}
          </div>
          <h2 className="text-white font-bold text-lg sm:text-xl leading-tight line-clamp-3 mb-2 group-hover:text-primary transition-colors">
            {article.title}
          </h2>
          <div className="flex items-center justify-between text-white/75 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-medium">{article.source_name}</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {timeAgo(article.published_at)}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {article.view_count.toLocaleString()}
              </span>
              <span className="flex items-center gap-1">
                <Share2 className="w-3 h-3" />
                {article.share_count}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        className="flex gap-3 cursor-pointer group hover:bg-muted rounded-lg p-2 transition-colors"
        onClick={handleClick}
      >
        {article.image_url && (
          <img
            src={article.image_url}
            alt={article.title}
            className="w-20 h-16 object-cover rounded-md shrink-0"
            loading="lazy"
          />
        )}
        <div className="flex-1 min-w-0">
          <span className={`inline-block text-xs font-bold px-1.5 py-0.5 rounded mb-1 ${categoryColors[article.category] || "bg-primary text-white"}`}>
            {categoryLabels[article.category] || article.category}
          </span>
          <h4 className="text-sm font-semibold line-clamp-2 group-hover:text-primary transition-colors leading-snug">
            {article.title}
          </h4>
          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
            <span>{article.source_name}</span>
            <span>·</span>
            <span>{timeAgo(article.published_at)}</span>
          </div>
        </div>
      </div>
    );
  }

  // Standard card
  return (
    <div
      className="article-card bg-card rounded-xl overflow-hidden cursor-pointer group border border-border"
      onClick={handleClick}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-44">
        <img
          src={article.image_url || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800"}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-bold px-2 py-1 rounded ${categoryColors[article.category] || "bg-primary text-white"}`}>
            {categoryLabels[article.category] || article.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors mb-2">
          {article.title}
        </h3>
        {article.summary && (
          <p className="text-muted-foreground text-sm line-clamp-2 mb-3">{article.summary}</p>
        )}

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {article.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border pt-3">
          <div className="flex items-center gap-2">
            <span className="font-medium text-foreground">{article.source_name}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {timeAgo(article.published_at)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="hover:text-primary transition-colors"
              onClick={(e) => { e.stopPropagation(); }}
            >
              <BookmarkPlus className="w-4 h-4" />
            </button>
            <button
              className="hover:text-primary transition-colors"
              onClick={(e) => { e.stopPropagation(); }}
            >
              <Share2 className="w-4 h-4" />
            </button>
            <a
              href={article.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
