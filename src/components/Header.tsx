import { useState } from "react";
import { Search, Moon, Sun, Bell, User, Menu, X, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTheme } from "next-themes";
import { Link, useNavigate } from "react-router-dom";

const categories = [
  { label: "À la Une", value: "all" },
  { label: "Politique", value: "politique" },
  { label: "Économie", value: "economie" },
  { label: "Sport", value: "sport" },
  { label: "Société", value: "societe" },
  { label: "Culture", value: "culture" },
  { label: "International", value: "international" },
  { label: "Sous-région", value: "sous-region" },
  { label: "Santé", value: "sante" },
  { label: "Technologie", value: "technologie" },
];

interface HeaderProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onSearch: (query: string) => void;
}

export const Header = ({ activeCategory, onCategoryChange, onSearch }: HeaderProps) => {
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-1 px-4">
        <div className="container mx-auto flex items-center justify-between text-xs">
          <span className="font-semibold tracking-wide">🇧🇯 BéninActu — L'actualité de l'Afrique de l'Ouest</span>
          <span className="hidden sm:block">{new Date().toLocaleDateString("fr-FR", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
            <Newspaper className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="hidden sm:block">
            <span className="text-xl font-bold text-primary">Bénin</span>
            <span className="text-xl font-bold text-accent-red">Actu</span>
          </div>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Rechercher dans les actualités..."
              className="pl-9 bg-muted border-0 focus-visible:ring-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="hidden sm:flex"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
          <Button variant="ghost" size="icon" className="hidden sm:flex relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent-red rounded-full"></span>
          </Button>
          <Button
            variant="default"
            size="sm"
            className="hidden sm:flex"
            onClick={() => navigate("/auth")}
          >
            <User className="w-4 h-4 mr-1" />
            Connexion
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="sm:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Categories nav */}
      <nav className="border-t border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="flex gap-0 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => onCategoryChange(cat.value)}
                className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                  activeCategory === cat.value
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-card border-t border-border px-4 py-3 space-y-3">
          <Button variant="default" className="w-full" onClick={() => navigate("/auth")}>
            <User className="w-4 h-4 mr-2" />
            Connexion / Inscription
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? <Sun className="w-4 h-4 mr-1" /> : <Moon className="w-4 h-4 mr-1" />}
              {theme === "dark" ? "Mode clair" : "Mode sombre"}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
