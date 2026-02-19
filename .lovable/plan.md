
## 🗞️ BéninActu — Plateforme d'Agrégation d'Actualités Locales

### Vision du projet
Une plateforme moderne qui centralise, analyse et redistribue toutes les actualités du Bénin et de la sous-région ouest-africaine, en temps réel, depuis les sites web, flux RSS et réseaux sociaux.

---

### 🏠 Page d'accueil (Feed principal)
- **Header** avec logo, barre de navigation par catégories (Politique, Économie, Sport, Société, Culture, International, Sous-région), et barre de recherche
- **Bandeau défilant** des dernières actualités en temps réel
- **Grille d'actualités** : articles mis en avant (top stories) + flux chronologique des dernières nouvelles
- **Filtres** par source, par région (Bénin, Togo, Nigeria, Ghana, Côte d'Ivoire…), par date
- **Indicateur de tendances** : mots-clés et sujets les plus relayés du moment
- Lecteur de mode sombre/clair

---

### 📰 Page Article
- Aperçu complet de l'article avec photo, titre, source, date, résumé automatique
- Lien vers la source originale
- Tags associés et articles similaires
- Boutons de partage (WhatsApp, Facebook, Twitter/X)
- Section commentaires (modérée)

---

### 🔍 Outil d'Agrégation & Analyse
- **Tableau de bord d'analyse** : graphiques des sujets les plus couverts, évolution par heure/jour
- **Nuage de mots-clés** : tendances visuelles en temps réel
- **Comparaison de sources** : voir comment différents médias couvrent un même sujet
- **Score de popularité** : articles les plus partagés sur les réseaux sociaux
- Résumé IA automatique des gros sujets du jour

---

### 👤 Espace Utilisateur (Freemium)

**Accès gratuit (sans inscription) :**
- Consultation des actualités du jour
- Recherche dans les archives (7 derniers jours)
- Partage d'articles

**Compte gratuit (avec inscription) :**
- Sauvegarde d'articles favoris
- Personnalisation des catégories suivies
- Alertes sur des mots-clés choisis (ex : "élections", "CEDEAO")
- Accès aux archives complètes

**Abonnement Premium (payant) :**
- Newsletter email quotidienne personnalisée avec la revue de presse du jour
- Newsletter hebdomadaire avec analyse de la semaine
- Accès au tableau de bord d'analyse complet
- Résumés IA exclusifs
- Alertes instantanées par email sur les sujets suivis

---

### 📧 Système de Newsletter
- **Newsletter quotidienne** : envoi automatique chaque matin (ex : 7h) avec les 10 meilleurs articles de la veille
- **Newsletter hebdomadaire** : résumé et analyse de la semaine
- **Alertes thématiques** : notification email dès qu'un sujet suivi est mentionné
- Gestion des préférences d'abonnement depuis le compte utilisateur

---

### ⚙️ Administration (Back-office)
- Tableau de bord des sources agrégées (sites actifs, flux RSS configurés)
- Gestion des articles (modération, mise en avant, suppression)
- Gestion des utilisateurs et abonnements
- Statistiques de la plateforme (visites, articles agrégés, abonnés)
- Configuration des sources à scraper et des comptes réseaux sociaux à surveiller

---

### 🛠️ Architecture Technique
- **Frontend** : React + TypeScript + Tailwind CSS (design moderne, responsive, mobile-first)
- **Backend** : Lovable Cloud (Supabase) pour la base de données, l'authentification et les fonctions serveur
- **Agrégation** : Firecrawl (scraping + recherche web) pour collecter automatiquement les actualités
- **Email** : Système de newsletter automatisé via Supabase Edge Functions
- **IA** : Résumé automatique des articles et détection de tendances
- **Paiement** : Stripe pour les abonnements premium

---

### 🚀 Ordre de développement
1. **Interface principale** : accueil, navigation, affichage des articles avec données de démonstration
2. **Authentification** : inscription, connexion, profil utilisateur
3. **Agrégation automatique** : connexion Firecrawl pour scraper les sources
4. **Système d'abonnement** : Stripe pour les plans premium
5. **Newsletter email** : envoi automatisé quotidien et hebdomadaire
6. **Tableau d'analyse** : graphiques et tendances en temps réel
7. **Back-office** : interface d'administration

