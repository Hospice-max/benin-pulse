import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { AmbientVideoBackground } from "@/components/AmbientVideoBackground";
import { useLanguage } from "@/lib/i18n";

const PrivacyPage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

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
          Politique de confidentialité
        </h1>
        <p className="text-sm text-muted-foreground mb-8 max-w-2xl">
          Protection des données conforme à la Loi n°2017-20 portant Code du numérique en République du Bénin.
        </p>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <section className="space-y-2 max-w-[78ch]">
            <h2 className="font-display text-xl font-semibold text-foreground">
              1. Accès sans compte
            </h2>
            <p>
              La consultation de BéninActu, la lecture directe des articles, les vidéos et Shorts, les évènements et l'annuaire des gouvernements ne nécessitent aucune création de compte. Vos articles favoris sont enregistrés uniquement dans votre navigateur.
            </p>
          </section>

          <section className="space-y-2 pt-5 border-t border-border/60 max-w-[78ch]">
            <h2 className="font-display text-xl font-semibold text-foreground">
              2. Newsletter Firebase
            </h2>
            <p>
              Si vous vous inscrivez à la newsletter, votre adresse email et vos préférences (langue parmi Français, English, Deutsch ou Español, fréquence et régions) sont enregistrées dans Firebase Firestore en mode écriture seule : aucune adresse n'est lisible publiquement ni revendue à des tiers.
            </p>
          </section>

          <section className="space-y-2 pt-5 border-t border-border/60 max-w-[78ch]">
            <h2 className="font-display text-xl font-semibold text-foreground">
              3. Sources et lecture intégrée
            </h2>
            <p>
              Les actualités, vidéos, évènements et extraits affichés dans le lecteur intégré proviennent en temps réel de sources publiques vérifiées et affichent systématiquement les liens vers les éditeurs originaux. BéninActu ne revendique pas la propriété des contenus tiers.
            </p>
          </section>

          <section className="space-y-2 pt-5 border-t border-border/60 max-w-[78ch]">
            <h2 className="font-display text-xl font-semibold text-foreground">
              4. Contact
            </h2>
            <p>
              Pour toute demande de désinscription ou de suppression de vos données :{" "}
              <a
                href="mailto:privacy@beninactu.com"
                className="text-primary hover:underline"
              >
                privacy@beninactu.com
              </a>
            </p>
          </section>
        </div>
      </main>
      </div>
    </div>
  );
};

export default PrivacyPage;
