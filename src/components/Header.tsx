import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export const Header = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === "/";

  const scrollOrGo = (hash: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/${hash}`);
      return;
    }
    const id = hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navItems: Array<{ label: string; action: () => void }> = [
    { label: t.navNews, action: () => scrollOrGo("#actualites") },
    { label: t.navCritical, action: () => scrollOrGo("#critique") },
    { label: t.navVideos, action: () => scrollOrGo("#videos") },
    { label: t.navEvents, action: () => scrollOrGo("#evenements") },
    { label: t.navGovernments, action: () => scrollOrGo("#gouvernements") },
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 lg:px-10 pt-3">
      <div className="glass-panel-strong w-full rounded-2xl px-5 lg:px-7 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          className="font-display text-xl lg:text-2xl font-semibold tracking-tight text-foreground whitespace-nowrap shrink-0"
        >
          BéninActu
        </Link>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-muted-foreground">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="hover:text-foreground transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollOrGo("#newsletter")}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            {t.navNewsletter}
          </button>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl hover:bg-muted/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="glass-panel-strong lg:hidden w-full mt-2 rounded-2xl p-4 space-y-1.5">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:bg-muted/60 transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollOrGo("#newsletter")}
            className="w-full mt-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground"
          >
            {t.navNewsletter}
          </button>
        </div>
      )}
    </header>
  );
};
