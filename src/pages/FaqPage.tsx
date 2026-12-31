import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
import { Header } from "@/components/Header";
import { AmbientVideoBackground } from "@/components/AmbientVideoBackground";
import { useLanguage } from "@/lib/i18n";

const faqs = [
  {
    q: "Que propose BéninActu au quotidien ?",
    a: "BéninActu agrège en temps réel les actualités vérifiées du Bénin et de l'Afrique de l'Ouest en Français, English, Deutsch et Español. Vous pouvez lire les articles directement dans l'application, suivre les cas critiques, regarder les vidéos et Shorts, consulter l'agenda des évènements et parcourir l'annuaire des gouvernements.",
  },
  {
    q: "En quoi le Radar de Convergence Régionale est-il différent ?",
    a: "Ce module vise à comparer la façon dont Cotonou, Lomé, Lagos, Accra ou Abidjan abordent un même dossier économique ou politique. Il est temporairement bloqué en attendant la disponibilité de l'intelligence artificielle.",
  },
  {
    q: "Faut-il créer un compte pour utiliser BéninActu ?",
    a: "Non. Toutes les actualités, la lecture directe, les vidéos, les évènements, les gouvernements, les cas critiques et les favoris locaux sont accessibles librement sans inscription. Vous pouvez simplement vous abonner à la newsletter gratuite.",
  },
  {
    q: "Comment fonctionne l'inscription à la newsletter ?",
    a: "Renseignez votre email, la fréquence souhaitée (quotidienne ou hebdomadaire), votre langue (Français, English, Deutsch ou Español) et les régions suivies. Vos préférences sont enregistrées en toute confidentialité dans Firebase.",
  },
];

const FaqPage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="ambient-canvas flex flex-col min-h-screen relative">
      <AmbientVideoBackground />
      <div className="relative z-10 flex flex-col min-h-screen w-full">
      <Header />

      <main className="flex-1 w-full px-3 sm:px-6 lg:px-10 xl:px-14 py-12">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.backHome}</span>
        </button>

        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-3">
          Foire aux questions
        </h1>
        <p className="text-sm text-muted-foreground mb-8 max-w-2xl">
          Comprendre le fonctionnement de BéninActu, de la lecture directe, des vidéos, des évènements, des gouvernements et du Radar CEDEAO.
        </p>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 divide-y divide-border/60">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-4 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left flex items-start justify-between gap-4 py-1"
                >
                  <span className="font-display text-lg font-medium text-foreground">
                    {item.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  )}
                </button>
                {isOpen && (
                  <p className="pt-2.5 text-sm leading-relaxed text-muted-foreground max-w-[78ch]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </main>
      </div>
    </div>
  );
};

export default FaqPage;
