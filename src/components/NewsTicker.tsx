import { Clock, TrendingUp } from "lucide-react";

interface TickerItem {
  title: string;
  category: string;
}

interface NewsTickerProps {
  items: TickerItem[];
}

const categoryColors: Record<string, string> = {
  politique: "bg-blue-600",
  economie: "bg-amber-600",
  sport: "bg-green-600",
  societe: "bg-purple-600",
  culture: "bg-pink-600",
  international: "bg-red-600",
  "sous-region": "bg-orange-600",
  sante: "bg-teal-600",
  technologie: "bg-indigo-600",
};

export const NewsTicker = ({ items }: NewsTickerProps) => {
  if (!items.length) return null;

  const doubledItems = [...items, ...items];

  return (
    <div className="bg-foreground text-background overflow-hidden">
      <div className="flex items-center">
        {/* Label fixe */}
        <div className="flex items-center gap-2 bg-accent-red text-white px-4 py-2 shrink-0 z-10">
          <TrendingUp className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider whitespace-nowrap">En direct</span>
        </div>

        {/* Ticker défilant */}
        <div className="flex-1 overflow-hidden relative">
          <div className="ticker-content inline-flex items-center gap-8 py-2 px-4">
            {doubledItems.map((item, i) => (
              <span key={i} className="flex items-center gap-3 text-sm">
                <span className={`${categoryColors[item.category] || "bg-primary"} text-white text-xs px-2 py-0.5 rounded font-medium uppercase`}>
                  {item.category}
                </span>
                <span className="text-background/90 hover:text-background cursor-pointer">{item.title}</span>
                <span className="text-background/30">•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Heure */}
        <div className="hidden sm:flex items-center gap-1 px-3 text-xs text-background/70 shrink-0 border-l border-background/20">
          <Clock className="w-3 h-3" />
          <span>{new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
      </div>
    </div>
  );
};
