import { Globe, Filter, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const regions = [
  { label: "Toute la région", value: "all" },
  { label: "🇧🇯 Bénin", value: "benin" },
  { label: "🇹🇬 Togo", value: "togo" },
  { label: "🇳🇬 Nigeria", value: "nigeria" },
  { label: "🇬🇭 Ghana", value: "ghana" },
  { label: "🇨🇮 Côte d'Ivoire", value: "cote-divoire" },
  { label: "🇸🇳 Sénégal", value: "senegal" },
  { label: "🇧🇫 Burkina Faso", value: "burkina-faso" },
  { label: "🇲🇱 Mali", value: "mali" },
  { label: "🇳🇪 Niger", value: "niger" },
  { label: "🌍 Autres", value: "autres" },
];

const sortOptions = [
  { label: "Les plus récents", value: "recent" },
  { label: "Les plus vus", value: "views" },
  { label: "Les plus partagés", value: "shares" },
];

interface FiltersBarProps {
  activeRegion: string;
  activeSortBy: string;
  onRegionChange: (region: string) => void;
  onSortChange: (sort: string) => void;
  totalArticles: number;
}

export const FiltersBar = ({
  activeRegion,
  activeSortBy,
  onRegionChange,
  onSortChange,
  totalArticles,
}: FiltersBarProps) => {
  const activeRegionLabel = regions.find((r) => r.value === activeRegion)?.label || "Toute la région";
  const activeSortLabel = sortOptions.find((s) => s.value === activeSortBy)?.label || "Les plus récents";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-medium text-muted-foreground">
          {totalArticles} article{totalArticles > 1 ? "s" : ""}
        </span>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {/* Filtre région */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 h-8">
              <Globe className="w-3.5 h-3.5" />
              {activeRegionLabel}
              <ChevronDown className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Région</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {regions.map((r) => (
              <DropdownMenuItem
                key={r.value}
                onClick={() => onRegionChange(r.value)}
                className={activeRegion === r.value ? "text-primary font-medium" : ""}
              >
                {r.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Filtre tri */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 h-8">
              {activeSortLabel}
              <ChevronDown className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Trier par</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {sortOptions.map((s) => (
              <DropdownMenuItem
                key={s.value}
                onClick={() => onSortChange(s.value)}
                className={activeSortBy === s.value ? "text-primary font-medium" : ""}
              >
                {s.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};
