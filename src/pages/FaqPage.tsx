import { useNavigate } from "react-router-dom";
import { ArrowLeft, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Header } from "@/components/Header";

const faqs = [
  {
    category: "Général",
    items: [
      {
        q: "Qu'est-ce que BéninActu ?",
        a: "BéninActu est une plateforme d'agrégation d'actualités qui collecte automatiquement les informations les plus récentes du Bénin et de l'Afrique de l'Ouest depuis des dizaines de sources Web. Notre algorithme analyse les actualités des dernières 24 à 48 heures et les classe par pertinence, catégorie et région."
      },
      {
        q: "D'où proviennent les actualités ?",
        a: "Toutes les actualités affichées sur BéninActu sont collectées automatiquement depuis des sources web publiques (sites d'information, portails d'actualités) via notre moteur de recherche et d'agrégation. Nous ne créons aucun contenu : nous redirigeons toujours vers la source originale."
      },
      {
        q: "À quelle fréquence les actualités sont-elles mises à jour ?",
        a: "Notre algorithme actualise le flux d'informations régulièrement, en ciblant les articles publiés dans les dernières 24 à 48 heures. Vous pouvez également rafraîchir manuellement le flux depuis l'interface."
      },
      {
        q: "L'accès à la plateforme est-il gratuit ?",
        a: "Oui ! La consultation des actualités du jour est entièrement gratuite, sans inscription. Créer un compte gratuit vous donne accès aux archives, aux favoris et aux alertes personnalisées. Un abonnement Premium est disponible pour accéder aux newsletters quotidiennes, aux résumés IA et aux analyses hebdomadaires."
      },
    ]
  },
  {
    category: "Compte & Abonnement",
    items: [
      {
        q: "Comment créer un compte ?",
        a: "Cliquez sur 'Connexion' dans le menu, puis sur 'Créer un compte'. Renseignez votre email et un mot de passe. Vous recevrez un email de confirmation à valider avant de pouvoir vous connecter."
      },
      {
        q: "Que comprend l'abonnement Premium ?",
        a: "L'abonnement Premium inclut : une newsletter quotidienne personnalisée envoyée chaque matin à 7h, une analyse hebdomadaire de la semaine, des résumés IA exclusifs, des alertes instantanées par email sur vos sujets suivis, et un accès complet au tableau de bord d'analyse."
      },
      {
        q: "Puis-je personnaliser mes catégories d'actualités ?",
        a: "Oui, une fois connecté, vous pouvez sélectionner vos catégories préférées (Politique, Sport, Économie, etc.) et définir des mots-clés d'alerte depuis votre profil. Les notifications seront envoyées dès qu'un sujet correspondant est détecté."
      },
      {
        q: "Comment résilier mon abonnement Premium ?",
        a: "Vous pouvez gérer et résilier votre abonnement depuis votre espace profil, rubrique 'Abonnement'. La résiliation prend effet à la fin de la période en cours."
      },
    ]
  },
  {
    category: "Données & Vie privée",
    items: [
      {
        q: "Mes données personnelles sont-elles protégées ?",
        a: "Absolument. BéninActu collecte uniquement les données strictement nécessaires au fonctionnement du service (email, préférences). Vos données ne sont jamais vendues à des tiers. Consultez notre Politique de confidentialité pour plus de détails."
      },
      {
        q: "Comment supprimer mon compte ?",
        a: "Vous pouvez demander la suppression de votre compte et de toutes vos données depuis votre profil, rubrique 'Compte', ou en nous contactant à privacy@beninactu.com. La suppression est effective sous 30 jours."
      },
      {
        q: "Utilisez-vous des cookies ?",
        a: "Nous utilisons des cookies essentiels pour maintenir votre session et vos préférences, et des cookies analytiques anonymisés pour améliorer notre service. Vous pouvez refuser les cookies non essentiels via le bandeau de consentement."
      },
    ]
  },
  {
    category: "Technique",
    items: [
      {
        q: "L'application est-elle disponible sur mobile ?",
        a: "BéninActu est une application web responsive, optimisée pour mobile, tablette et desktop. Elle fonctionne directement depuis votre navigateur, sans installation nécessaire."
      },
      {
        q: "Comment signaler un article inapproprié ou une erreur ?",
        a: "Vous pouvez utiliser le bouton de signalement disponible sur chaque article, ou nous contacter directement à contact@beninactu.com. Nous traitons les signalements sous 48 heures ouvrées."
      },
      {
        q: "Je suis éditeur de presse, puis-je intégrer BéninActu ?",
        a: "Oui ! Si vous êtes un organe de presse béninois ou ouest-africain et souhaitez figurer parmi nos sources agrégées, contactez-nous à partenaires@beninactu.com. Nous examinons toutes les demandes."
      },
    ]
  }
];

const FaqItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button
        className="w-full text-left py-4 flex items-start justify-between gap-4 group"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-sm sm:text-base group-hover:text-primary transition-colors">{q}</span>
        {open
          ? <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
          : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />}
      </button>
      {open && (
        <p className="pb-4 text-sm text-muted-foreground leading-relaxed">{a}</p>
      )}
    </div>
  );
};

const FaqPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header
        activeCategory="all"
        onCategoryChange={() => {}}
        onSearch={() => {}}
      />

      <main className="container mx-auto px-4 py-10 max-w-3xl">
        <Button variant="ghost" size="sm" className="mb-6 gap-2" onClick={() => navigate("/")}>
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Button>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
            <HelpCircle className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Foire aux Questions</h1>
            <p className="text-muted-foreground text-sm">Tout ce que vous devez savoir sur BéninActu</p>
          </div>
        </div>

        <div className="space-y-6">
          {faqs.map((section) => (
            <section key={section.category} className="bg-card border border-border rounded-xl p-5">
              <h2 className="text-base font-bold text-primary mb-3 uppercase tracking-wide text-xs">
                {section.category}
              </h2>
              {section.items.map((item) => (
                <FaqItem key={item.q} q={item.q} a={item.a} />
              ))}
            </section>
          ))}
        </div>

        <div className="mt-10 bg-muted rounded-xl p-6 text-center">
          <p className="font-semibold mb-1">Vous n'avez pas trouvé votre réponse ?</p>
          <p className="text-muted-foreground text-sm mb-4">Notre équipe répond sous 48h ouvrées.</p>
          <a
            href="mailto:contact@beninactu.com"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Nous contacter
          </a>
        </div>
      </main>
    </div>
  );
};

export default FaqPage;
