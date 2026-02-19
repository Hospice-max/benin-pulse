import { TrendingUp, Flame } from "lucide-react";

interface TrendingKeyword {
  keyword: string;
  count: number;
  category?: string;
}

interface TrendingWidgetProps {
  keywords: TrendingKeyword[];
}

const categoryColors: Record<string, string> = {
  politique: "text-blue-600",
  economie: "text-amber-600",
  sport: "text-green-600",
  societe: "text-purple-600",
  culture: "text-pink-600",
  international: "text-red-600",
  "sous-region": "text-orange-600",
  sante: "text-teal-600",
  technologie: "text-indigo-600",
};

export const TrendingWidget = ({ keywords }: TrendingWidgetProps) => {
  const maxCount = keywords.length > 0 ? Math.max(...keywords.map((k) => k.count)) : 1;

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 bg-accent-red/10 rounded-lg flex items-center justify-center">
          <Flame className="w-4 h-4 text-accent-red" />
        </div>
        <h3 className="font-bold text-sm uppercase tracking-wide">Tendances du jour</h3>
      </div>

      <div className="space-y-3">
        {keywords.map((kw, index) => (
          <div key={kw.keyword} className="flex items-center gap-3">
            <span className={`text-lg font-bold w-6 shrink-0 ${index < 3 ? "text-accent-red" : "text-muted-foreground"}`}>
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className={`text-sm font-medium capitalize ${kw.category ? categoryColors[kw.category] : "text-foreground"}`}>
                  #{kw.keyword}
                </span>
                <span className="text-xs text-muted-foreground">{kw.count} articles</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${index < 3 ? "bg-accent-red" : "bg-primary"}`}
                  style={{ width: `${(kw.count / maxCount) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-border">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <TrendingUp className="w-3 h-3" />
          <span>Mis à jour en temps réel</span>
        </div>
      </div>
    </div>
  );
};
