import { Mail, Star, Zap, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const NewsletterWidget = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-5 text-primary-foreground">
      <div className="flex items-center gap-2 mb-3">
        <Mail className="w-5 h-5" />
        <h3 className="font-bold text-sm uppercase tracking-wide">Newsletter BéninActu</h3>
      </div>
      <p className="text-primary-foreground/80 text-sm mb-4">
        Recevez chaque matin les 10 meilleures actualités du Bénin et de la sous-région.
      </p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Check className="w-4 h-4 shrink-0 text-accent-gold" />
          <span>Revue quotidienne à 7h</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Check className="w-4 h-4 shrink-0 text-accent-gold" />
          <span>Analyse hebdomadaire</span>
        </div>
        <div className="flex items-center gap-2 text-sm opacity-70">
          <Star className="w-4 h-4 shrink-0 text-accent-gold" />
          <span className="text-xs">Premium : Résumés IA exclusifs</span>
        </div>
      </div>

      <Button
        variant="secondary"
        className="w-full bg-white text-primary hover:bg-white/90 font-semibold"
        onClick={() => navigate("/auth")}
      >
        <Zap className="w-4 h-4 mr-1" />
        S'abonner gratuitement
      </Button>
    </div>
  );
};

export const SourcesWidget = ({ sources }: { sources: Array<{ name: string; region: string; article_count: number }> }) => {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <h3 className="font-bold text-sm uppercase tracking-wide mb-4">Sources agrégées</h3>
      <div className="space-y-2">
        {sources.map((source) => (
          <div key={source.name} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
            <div>
              <p className="text-sm font-medium">{source.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{source.region}</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-green-500" title="Actif" />
          </div>
        ))}
      </div>
    </div>
  );
};
