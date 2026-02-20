import { useNavigate } from "react-router-dom";
import { ArrowLeft, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-lg font-bold mb-3 text-foreground border-l-4 border-primary pl-3">{title}</h2>
    <div className="text-sm text-muted-foreground leading-relaxed space-y-2">{children}</div>
  </section>
);

const PrivacyPage = () => {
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
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Politique de confidentialité</h1>
            <p className="text-muted-foreground text-sm">Dernière mise à jour : 20 février 2026</p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 sm:p-8">

          <Section title="1. Préambule">
            <p>
              BéninActu (ci-après "le Service", "nous") est une plateforme d'agrégation d'actualités exploitée conformément aux lois en vigueur en République du Bénin et au Règlement Général sur la Protection des Données (RGPD) de l'Union Européenne lorsqu'applicable.
            </p>
            <p>
              La présente Politique de confidentialité décrit comment nous collectons, utilisons, stockons et protégeons vos données personnelles lorsque vous utilisez BéninActu.
            </p>
          </Section>

          <Section title="2. Données collectées">
            <p><strong className="text-foreground">2.1 Données fournies volontairement :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Adresse email (lors de l'inscription)</li>
              <li>Nom d'affichage (facultatif)</li>
              <li>Préférences éditoriales (catégories suivies, mots-clés d'alerte)</li>
              <li>Informations de paiement (traitées par notre prestataire Stripe — nous ne stockons jamais les données de carte)</li>
            </ul>
            <p className="mt-2"><strong className="text-foreground">2.2 Données collectées automatiquement :</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Adresse IP (anonymisée après 24h)</li>
              <li>Données de navigation (pages visitées, articles consultés) à des fins statistiques anonymisées</li>
              <li>Type de navigateur et de dispositif</li>
              <li>Cookies de session et de préférences (voir section 6)</li>
            </ul>
          </Section>

          <Section title="3. Finalités du traitement">
            <p>Vos données sont utilisées pour :</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Gérer votre compte et vous authentifier de manière sécurisée</li>
              <li>Personnaliser votre flux d'actualités selon vos préférences</li>
              <li>Envoyer les newsletters et alertes auxquelles vous avez souscrit</li>
              <li>Traiter les paiements d'abonnement Premium</li>
              <li>Améliorer le service par des analyses statistiques anonymisées</li>
              <li>Assurer la sécurité et prévenir les usages frauduleux</li>
              <li>Répondre à vos demandes de support</li>
            </ul>
          </Section>

          <Section title="4. Base légale du traitement">
            <p>Conformément au RGPD et aux réglementations applicables, nos traitements sont fondés sur :</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong className="text-foreground">Exécution du contrat</strong> : gestion de votre compte et fourniture du service</li>
              <li><strong className="text-foreground">Consentement</strong> : envoi de newsletters et cookies non essentiels</li>
              <li><strong className="text-foreground">Intérêt légitime</strong> : sécurité du service, statistiques anonymisées</li>
              <li><strong className="text-foreground">Obligation légale</strong> : conservation de certaines données financières</li>
            </ul>
          </Section>

          <Section title="5. Partage des données">
            <p>
              Nous ne vendons jamais vos données personnelles. Nous pouvons les partager uniquement avec :
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong className="text-foreground">Prestataires techniques</strong> : hébergement (Supabase/PostgreSQL), paiement (Stripe), envoi d'emails (confidentiel)</li>
              <li><strong className="text-foreground">Autorités compétentes</strong> : uniquement en cas d'obligation légale</li>
            </ul>
            <p>Tous nos prestataires sont soumis à des accords de confidentialité stricts.</p>
          </Section>

          <Section title="6. Cookies">
            <p><strong className="text-foreground">Cookies essentiels</strong> (toujours actifs) :</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Session d'authentification</li>
              <li>Préférences de thème (clair/sombre)</li>
            </ul>
            <p className="mt-2"><strong className="text-foreground">Cookies analytiques</strong> (avec votre consentement) :</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Statistiques anonymisées de navigation pour améliorer le service</li>
            </ul>
            <p className="mt-2">Vous pouvez gérer vos préférences de cookies à tout moment depuis le bandeau de consentement.</p>
          </Section>

          <Section title="7. Durée de conservation">
            <ul className="list-disc pl-5 space-y-1">
              <li>Données de compte actif : durée de vie du compte</li>
              <li>Données après clôture du compte : supprimées sous 30 jours</li>
              <li>Données de paiement : 10 ans (obligation légale)</li>
              <li>Logs de sécurité : 12 mois</li>
              <li>IP anonymisées : 24 heures</li>
            </ul>
          </Section>

          <Section title="8. Vos droits">
            <p>Conformément au RGPD et à la Loi n°2017-20 portant code du numérique en République du Bénin, vous disposez des droits suivants :</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong className="text-foreground">Droit d'accès</strong> : obtenir une copie de vos données</li>
              <li><strong className="text-foreground">Droit de rectification</strong> : corriger vos données inexactes</li>
              <li><strong className="text-foreground">Droit à l'effacement</strong> : supprimer votre compte et vos données</li>
              <li><strong className="text-foreground">Droit à la portabilité</strong> : exporter vos données dans un format lisible</li>
              <li><strong className="text-foreground">Droit d'opposition</strong> : vous opposer à certains traitements</li>
              <li><strong className="text-foreground">Droit de retrait du consentement</strong> : à tout moment pour les traitements basés sur votre consentement</li>
            </ul>
            <p className="mt-2">
              Pour exercer vos droits, contactez notre Délégué à la Protection des Données à : <strong className="text-foreground">privacy@beninactu.com</strong>. Nous répondons sous 30 jours.
            </p>
          </Section>

          <Section title="9. Sécurité">
            <p>
              Nous mettons en œuvre des mesures techniques et organisationnelles adaptées pour protéger vos données :
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Chiffrement des données en transit (HTTPS/TLS 1.3)</li>
              <li>Chiffrement des mots de passe (bcrypt)</li>
              <li>Authentification sécurisée avec validation d'email</li>
              <li>Contrôle d'accès aux données par rôles (RLS)</li>
              <li>Sauvegardes chiffrées quotidiennes</li>
            </ul>
          </Section>

          <Section title="10. Mineurs">
            <p>
              BéninActu n'est pas destiné aux personnes de moins de 16 ans. Nous ne collectons pas sciemment de données relatives à des mineurs. Si vous êtes parent et constatez que votre enfant nous a fourni des données, contactez-nous immédiatement.
            </p>
          </Section>

          <Section title="11. Modifications">
            <p>
              Nous nous réservons le droit de modifier la présente politique. En cas de modification substantielle, nous vous en informerons par email ou par notification sur la plateforme au moins 30 jours avant l'entrée en vigueur des changements.
            </p>
          </Section>

          <Section title="12. Contact">
            <p>Pour toute question relative à cette politique :</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong className="text-foreground">Email</strong> : privacy@beninactu.com</li>
              <li><strong className="text-foreground">Adresse</strong> : BéninActu, Cotonou, République du Bénin</li>
            </ul>
          </Section>
        </div>
      </main>

      <footer className="mt-8 py-6 text-center text-xs text-muted-foreground border-t border-border">
        © 2026 BéninActu — Politique de confidentialité v1.0
      </footer>
    </div>
  );
};

export default PrivacyPage;
