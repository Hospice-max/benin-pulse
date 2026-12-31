import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "fr" | "en" | "de" | "es";

const STORAGE_KEY = "beninactu_lang";

export interface Translations {
  navNews: string;
  navCritical: string;
  navVideos: string;
  navEvents: string;
  navGovernments: string;
  navNewsletter: string;

  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  liveRefresh: string;
  liveRefreshing: string;
  lastUpdated: string;
  filteringLoader: string;
  searchPlaceholder: string;
  themeLight: string;
  themeDark: string;
  ambientPause: string;
  ambientPlay: string;

  allRegions: string;
  allCategories: string;
  latestSectionTitle: string;
  savedTabLabel: string;
  noArticlesTitle: string;
  noArticlesDesc: string;
  loadLiveBtn: string;
  readHere: string;
  readOriginal: string;
  imageUnavailable: string;
  whyItMattersLabel: string;
  saveArticle: string;
  savedArticle: string;
  removedSaved: string;
  minRead: string;

  readerLoading: string;
  readerFallbackNote: string;
  readerClose: string;
  readerShare: string;
  readerCopied: string;
  readerBy: string;

  criticalKicker: string;
  criticalTitle: string;
  criticalSubtitle: string;
  criticalSeverityLabel: string;
  criticalEmpty: string;

  videosKicker: string;
  videosTitle: string;
  videosSubtitle: string;
  videosTabAll: string;
  videosTabFull: string;
  videosTabShorts: string;
  videosShortBadge: string;
  videosWatchBtn: string;
  videosOpenYoutube: string;
  videosEmpty: string;

  eventsKicker: string;
  eventsTitle: string;
  eventsSubtitle: string;
  eventsFeaturedLabel: string;
  eventsOpenBtn: string;

  govKicker: string;
  govTitle: string;
  govSubtitle: string;
  govCapitalLabel: string;
  govCurrencyLabel: string;
  govBlocLabel: string;
  govSinceLabel: string;

  radarKicker: string;
  radarTitle: string;
  radarSubtitle: string;
  radarPlaceholder: string;
  radarAnalyzeBtn: string;
  radarAnalyzing: string;
  radarConsensus: string;
  radarBeninLens: string;
  radarNeighbors: string;
  radarTakeaway: string;
  radarSuggestedLabel: string;
  radarLockedTitle: string;
  radarLockedDesc: string;
  radarLockedBadge: string;

  newsletterKicker: string;
  newsletterTitle: string;
  newsletterSubtitle: string;
  newsletterEmailPlaceholder: string;
  newsletterNamePlaceholder: string;
  newsletterFreqDaily: string;
  newsletterFreqWeekly: string;
  newsletterRegionsLabel: string;
  newsletterSubmit: string;
  newsletterSubmitting: string;
  newsletterSuccessTitle: string;
  newsletterSuccessDesc: string;
  newsletterEmailSentNote: string;
  newsletterEmailPendingNote: string;
  newsletterPrivacyNote: string;

  backHome: string;
  footerMission: string;
  footerFaq: string;
  footerPrivacy: string;
  footerContact: string;
  footerCopyright: string;

  errorGeneric: string;
}

const dictionaries: Record<Lang, Translations> = {
  fr: {
    navNews: "Actualités",
    navCritical: "Critique",
    navVideos: "Vidéos",
    navEvents: "Évènements",
    navGovernments: "Gouvernements",
    navNewsletter: "Newsletter",

    heroKicker: "Bénin & Afrique de l'Ouest · Édition en direct",
    heroTitle: "L'essentiel du Bénin et de la sous-région, clair et sans bruit.",
    heroSubtitle:
      "Dépêches vérifiées, lecture intégrale sur place, vidéos et Shorts des rédactions locales, agenda 2027 et panorama des gouvernements d'Afrique de l'Ouest.",
    heroPrimaryCta: "Explorer les dépêches",
    heroSecondaryCta: "Cas critiques",
    liveRefresh: "Actualiser",
    liveRefreshing: "Mise à jour…",
    lastUpdated: "Mis à jour à",
    filteringLoader: "Recherche en direct dans toutes les sources…",
    searchPlaceholder: "Rechercher un sujet, une ville, un pays…",
    themeLight: "Clair",
    themeDark: "Sombre",
    ambientPause: "Mettre en pause la vidéo d'ambiance",
    ambientPlay: "Relancer la vidéo d'ambiance",

    allRegions: "Toute la sous-région",
    allCategories: "Toutes",
    latestSectionTitle: "Dépêches en direct",
    savedTabLabel: "Favoris",
    noArticlesTitle: "Aucune dépêche pour ce filtre",
    noArticlesDesc:
      "Actualisez le flux en direct pour interroger l'ensemble des médias béninois et ouest-africains.",
    loadLiveBtn: "Charger les actualités",
    readHere: "Lire ici",
    readOriginal: "Source originale",
    imageUnavailable: "Image non disponible",
    whyItMattersLabel: "Ce qui change pour vous",
    saveArticle: "Enregistrer",
    savedArticle: "Enregistré",
    removedSaved: "Retiré des favoris",
    minRead: "min",

    readerLoading: "Chargement de l'article complet…",
    readerFallbackNote:
      "Cet éditeur limite la lecture intégrale externe. Voici l'extrait officiel — vous pouvez ouvrir la page d'origine ci-dessous.",
    readerClose: "Fermer",
    readerShare: "Copier le lien",
    readerCopied: "Lien copié",
    readerBy: "Par",

    criticalKicker: "Suivi prioritaire · Évènements majeurs",
    criticalTitle: "Cas critiques et alertes majeures",
    criticalSubtitle:
      "Crises sécuritaires, décisions institutionnelles majeures, urgences climatiques et grands dossiers économiques détectés automatiquement dans les flux vérifiés.",
    criticalSeverityLabel: "Prioritaire",
    criticalEmpty: "Aucune alerte critique détectée dans la sélection actuelle.",

    videosKicker: "Médias audiovisuels en continu",
    videosTitle: "Vidéos & Shorts",
    videosSubtitle:
      "Reportages, journaux télévisés et formats courts issus des chaînes officielles du Bénin et de la presse internationale.",
    videosTabAll: "Toutes",
    videosTabFull: "Vidéos",
    videosTabShorts: "Shorts",
    videosShortBadge: "Short",
    videosWatchBtn: "Regarder",
    videosOpenYoutube: "Ouvrir sur YouTube",
    videosEmpty: "Aucune vidéo disponible pour le moment.",

    eventsKicker: "Agenda culturel, économique et diplomatique",
    eventsTitle: "Évènements à venir",
    eventsSubtitle:
      "Festivals, sommets et rendez-vous majeurs au Bénin et dans la sous-région ouest-africaine.",
    eventsFeaturedLabel: "À la une · Agenda 2027",
    eventsOpenBtn: "Voir les détails",

    govKicker: "Institutions d'Afrique de l'Ouest · Décembre 2026",
    govTitle: "Gouvernements & Dirigeants",
    govSubtitle:
      "Panorama des chefs d'État et chefs de gouvernement en exercice au Bénin et dans les pays clés de la CEDEAO et de l'AES.",
    govCapitalLabel: "Capitale",
    govCurrencyLabel: "Monnaie",
    govBlocLabel: "Espace régional",
    govSinceLabel: "En fonction depuis",

    radarKicker: "Analyse comparée",
    radarTitle: "Radar de Convergence Régionale",
    radarSubtitle:
      "Comparez la façon dont Cotonou, Lomé, Lagos, Accra ou Abidjan abordent un même dossier économique ou politique.",
    radarPlaceholder: "Ex. : Corridor Cotonou-Lagos, prix du carburant, réforme numérique…",
    radarAnalyzeBtn: "Analyser les angles",
    radarAnalyzing: "Analyse croisée…",
    radarConsensus: "Ce sur quoi la région converge",
    radarBeninLens: "Prisme spécifique Bénin",
    radarNeighbors: "Regards croisés en Afrique de l'Ouest",
    radarTakeaway: "Repère pratique citoyen & business",
    radarSuggestedLabel: "Sujets recommandés",
    radarLockedTitle: "Temporairement bloqué",
    radarLockedDesc:
      "Ce module repose sur l'intelligence artificielle, qui n'est pas encore activée sur la plateforme.",
    radarLockedBadge: "Indisponible",

    newsletterKicker: "Gratuit · Sans création de compte",
    newsletterTitle: "Recevez l'essentiel chaque matin",
    newsletterSubtitle:
      "Un résumé vérifié du Bénin et de la sous-région, livré directement dans votre boîte mail en Français, English, Deutsch ou Español.",
    newsletterEmailPlaceholder: "votre@email.com",
    newsletterNamePlaceholder: "Prénom (optionnel)",
    newsletterFreqDaily: "Quotidienne (7h)",
    newsletterFreqWeekly: "Hebdomadaire",
    newsletterRegionsLabel: "Zones suivies",
    newsletterSubmit: "S'abonner gratuitement",
    newsletterSubmitting: "Inscription…",
    newsletterSuccessTitle: "Inscription confirmée",
    newsletterSuccessDesc:
      "Merci ! Vos préférences sont enregistrées dans Firebase pour vos prochains résumés BéninActu.",
    newsletterEmailSentNote:
      "Un email de bienvenue avec les titres du jour vient de vous être envoyé via Brevo.",
    newsletterEmailPendingNote:
      "L'envoi automatique d'emails via Brevo s'activera dès que les clés seront configurées côté serveur.",
    newsletterPrivacyNote:
      "Aucun mot de passe, aucune publicité intrusive. Votre adresse reste strictement privée.",

    backHome: "Retour aux actualités",
    footerMission:
      "Plateforme ouverte de veille en direct, lecture intégrale, vidéos et suivi institutionnel pour le Bénin et l'Afrique de l'Ouest.",
    footerFaq: "FAQ",
    footerPrivacy: "Confidentialité",
    footerContact: "Contact",
    footerCopyright: "© 2026 BéninActu. Tous les contenus restent la propriété de leurs éditeurs.",

    errorGeneric: "Une erreur est survenue. Veuillez réessayer.",
  },
  en: {
    navNews: "Headlines",
    navCritical: "Critical",
    navVideos: "Videos",
    navEvents: "Events",
    navGovernments: "Governments",
    navNewsletter: "Newsletter",

    heroKicker: "Benin & West Africa · Live edition",
    heroTitle: "The pulse of Benin and West Africa, clear and noise-free.",
    heroSubtitle:
      "Verified dispatches, full in-app reading, live newsroom videos and Shorts, 2027 agenda, and West African government profiles.",
    heroPrimaryCta: "Explore dispatches",
    heroSecondaryCta: "Critical desk",
    liveRefresh: "Refresh",
    liveRefreshing: "Updating…",
    lastUpdated: "Updated at",
    filteringLoader: "Querying all live news sources…",
    searchPlaceholder: "Search a topic, city, or country…",
    themeLight: "Light",
    themeDark: "Dark",
    ambientPause: "Pause ambient video",
    ambientPlay: "Play ambient video",

    allRegions: "All West Africa",
    allCategories: "All",
    latestSectionTitle: "Live dispatches",
    savedTabLabel: "Saved",
    noArticlesTitle: "No dispatches match this filter",
    noArticlesDesc:
      "Refresh the live feed to probe all available Benin and West African newsrooms.",
    loadLiveBtn: "Load live news",
    readHere: "Read here",
    readOriginal: "Original source",
    imageUnavailable: "Image unavailable",
    whyItMattersLabel: "Why it matters",
    saveArticle: "Save",
    savedArticle: "Saved",
    removedSaved: "Removed from saved",
    minRead: "min",

    readerLoading: "Loading full article…",
    readerFallbackNote:
      "This publisher restricts embedded full text. Here is the official summary — open the original link below to read more.",
    readerClose: "Close",
    readerShare: "Copy link",
    readerCopied: "Link copied",
    readerBy: "By",

    criticalKicker: "Priority desk · Major developments",
    criticalTitle: "Critical cases & major alerts",
    criticalSubtitle:
      "Security crises, major institutional shifts, climate emergencies, and headline economic developments flagged automatically from verified feeds.",
    criticalSeverityLabel: "Priority",
    criticalEmpty: "No critical alerts detected in the current feed.",

    videosKicker: "Broadcast & mobile streams",
    videosTitle: "Videos & Shorts",
    videosSubtitle:
      "TV bulletins, field reports, and vertical Shorts directly from official Benin and international broadcasters.",
    videosTabAll: "All",
    videosTabFull: "Videos",
    videosTabShorts: "Shorts",
    videosShortBadge: "Short",
    videosWatchBtn: "Watch",
    videosOpenYoutube: "Open on YouTube",
    videosEmpty: "No videos available right now.",

    eventsKicker: "Cultural, economic & diplomatic calendar",
    eventsTitle: "Upcoming events",
    eventsSubtitle:
      "Major festivals, summits, and forums across Benin and West Africa.",
    eventsFeaturedLabel: "Featured · 2027 Agenda",
    eventsOpenBtn: "View details",

    govKicker: "West African institutions · December 2026",
    govTitle: "Governments & Leaders",
    govSubtitle:
      "Directory of current heads of state and executive leaders across Benin, ECOWAS, and the Sahel alliance.",
    govCapitalLabel: "Capital",
    govCurrencyLabel: "Currency",
    govBlocLabel: "Regional bloc",
    govSinceLabel: "In office since",

    radarKicker: "Comparative analysis",
    radarTitle: "Regional Convergence Radar",
    radarSubtitle:
      "Compare how Cotonou, Lomé, Lagos, Accra, and Abidjan frame the same economic or geopolitical story.",
    radarPlaceholder: "E.g. Cotonou-Lagos corridor, fuel prices, digital reform…",
    radarAnalyzeBtn: "Compare angles",
    radarAnalyzing: "Cross-analyzing…",
    radarConsensus: "Regional consensus",
    radarBeninLens: "Benin specific lens",
    radarNeighbors: "Across West Africa",
    radarTakeaway: "Practical citizen & business takeaway",
    radarSuggestedLabel: "Suggested topics",
    radarLockedTitle: "Temporarily locked",
    radarLockedDesc:
      "This feature relies on AI analysis, which is not yet enabled on the platform.",
    radarLockedBadge: "Unavailable",

    newsletterKicker: "Free · No account required",
    newsletterTitle: "Get the essentials every morning",
    newsletterSubtitle:
      "A crisp verified digest of Benin and West Africa delivered directly to your inbox in French, English, German, or Spanish.",
    newsletterEmailPlaceholder: "you@email.com",
    newsletterNamePlaceholder: "First name (optional)",
    newsletterFreqDaily: "Daily (7 AM)",
    newsletterFreqWeekly: "Weekly",
    newsletterRegionsLabel: "Regions followed",
    newsletterSubmit: "Subscribe free",
    newsletterSubmitting: "Subscribing…",
    newsletterSuccessTitle: "Subscription confirmed",
    newsletterSuccessDesc:
      "Thank you! Your preferences are securely saved in Firebase for upcoming BéninActu digests.",
    newsletterEmailSentNote:
      "A welcome briefing with today's top headlines has just been sent to your inbox via Brevo.",
    newsletterEmailPendingNote:
      "Automatic emails via Brevo will activate once the server credentials are configured.",
    newsletterPrivacyNote:
      "No password, no spam. Your email remains strictly private.",

    backHome: "Back to headlines",
    footerMission:
      "Open real-time newsroom, full-text reader, broadcast videos, and regional governance guide for Benin and West Africa.",
    footerFaq: "FAQ",
    footerPrivacy: "Privacy",
    footerContact: "Contact",
    footerCopyright: "© 2026 BéninActu. All content remains the property of its original publishers.",

    errorGeneric: "Something went wrong. Please try again.",
  },
  de: {
    navNews: "Nachrichten",
    navCritical: "Kritisch",
    navVideos: "Videos",
    navEvents: "Termine",
    navGovernments: "Regierungen",
    navNewsletter: "Newsletter",

    heroKicker: "Benin & Westafrika · Live-Ausgabe",
    heroTitle: "Das Wichtigste aus Benin und Westafrika, klar und ohne Lärm.",
    heroSubtitle:
      "Geprüfte Meldungen, Direktlektüre in der App, Videos & Shorts, Veranstaltungskalender 2027 und Übersicht der Regierungen Westafrikas.",
    heroPrimaryCta: "Meldungen lesen",
    heroSecondaryCta: "Kritische Lage",
    liveRefresh: "Aktualisieren",
    liveRefreshing: "Lädt…",
    lastUpdated: "Aktualisiert um",
    filteringLoader: "Alle Live-Quellen werden durchsucht…",
    searchPlaceholder: "Thema, Stadt oder Land suchen…",
    themeLight: "Hell",
    themeDark: "Dunkel",
    ambientPause: "Hintergrundvideo pausieren",
    ambientPlay: "Hintergrundvideo abspielen",

    allRegions: "Ganz Westafrika",
    allCategories: "Alle",
    latestSectionTitle: "Live-Meldungen",
    savedTabLabel: "Gespeichert",
    noArticlesTitle: "Keine Meldungen für diesen Filter",
    noArticlesDesc:
      "Aktualisieren Sie den Feed, um alle verfügbaren Medien aus Benin und Westafrika abzufragen.",
    loadLiveBtn: "Nachrichten laden",
    readHere: "Hier lesen",
    readOriginal: "Originalquelle",
    imageUnavailable: "Bild nicht verfügbar",
    whyItMattersLabel: "Warum es wichtig ist",
    saveArticle: "Merken",
    savedArticle: "Gespeichert",
    removedSaved: "Aus Merkliste entfernt",
    minRead: "Min.",

    readerLoading: "Vollständiger Artikel wird geladen…",
    readerFallbackNote:
      "Dieser Verlag schränkt die Volltext-Einbettung ein. Unten können Sie den Originalartikel direkt öffnen.",
    readerClose: "Schließen",
    readerShare: "Link kopieren",
    readerCopied: "Link kopiert",
    readerBy: "Von",

    criticalKicker: "Priorität · Wichtige Ereignisse",
    criticalTitle: "Kritische Fälle & Eilmeldungen",
    criticalSubtitle:
      "Sicherheitskrisen, institutionelle Entscheidungen, Notlagen und zentrale Wirtschaftsmeldungen aus geprüften Quellen.",
    criticalSeverityLabel: "Priorität",
    criticalEmpty: "Aktuell keine kritischen Meldungen im ausgewählten Feed.",

    videosKicker: "TV & Kurzformate",
    videosTitle: "Videos & Shorts",
    videosSubtitle:
      "Reportagen, Nachrichten und Shorts von offiziellen Sendern aus Benin und internationalen Redaktionen.",
    videosTabAll: "Alle",
    videosTabFull: "Videos",
    videosTabShorts: "Shorts",
    videosShortBadge: "Short",
    videosWatchBtn: "Ansehen",
    videosOpenYoutube: "Auf YouTube öffnen",
    videosEmpty: "Derzeit sind keine Videos verfügbar.",

    eventsKicker: "Kultur-, Wirtschafts- & Diplomatiekalender",
    eventsTitle: "Kommende Veranstaltungen",
    eventsSubtitle:
      "Festivals, Gipfeltreffen und Foren in Benin und Westafrika.",
    eventsFeaturedLabel: "Höhepunkt · Agenda 2027",
    eventsOpenBtn: "Details ansehen",

    govKicker: "Institutionen Westafrikas · Dezember 2026",
    govTitle: "Regierungen & Staatschefs",
    govSubtitle:
      "Übersicht der amtierenden Staats- und Regierungschefs in Benin, der ECOWAS und den Sahel-Staaten.",
    govCapitalLabel: "Hauptstadt",
    govCurrencyLabel: "Währung",
    govBlocLabel: "Regionalblock",
    govSinceLabel: "Im Amt seit",

    radarKicker: "Vergleichende Analyse",
    radarTitle: "Regionaler Konvergenz-Radar",
    radarSubtitle:
      "Vergleichen Sie, wie Cotonou, Lomé, Lagos, Accra und Abidjan dasselbe Thema bewerten.",
    radarPlaceholder: "Z. B. Korridor Cotonou-Lagos, Kraftstoffpreise, Digitalreform…",
    radarAnalyzeBtn: "Perspektiven vergleichen",
    radarAnalyzing: "Analyse läuft…",
    radarConsensus: "Regionaler Konsens",
    radarBeninLens: "Benin-Perspektive",
    radarNeighbors: "Blick aus den Nachbarländern",
    radarTakeaway: "Praktische Einordnung",
    radarSuggestedLabel: "Empfohlene Themen",
    radarLockedTitle: "Vorübergehend gesperrt",
    radarLockedDesc:
      "Diese Funktion nutzt KI-Analysen, die auf der Plattform noch nicht verfügbar sind.",
    radarLockedBadge: "Nicht verfügbar",

    newsletterKicker: "Kostenlos · Ohne Konto",
    newsletterTitle: "Das Wichtigste jeden Morgen",
    newsletterSubtitle:
      "Ein kompakter Überblick zu Benin und Westafrika direkt per E-Mail auf Französisch, Englisch, Deutsch oder Spanisch.",
    newsletterEmailPlaceholder: "ihre@email.de",
    newsletterNamePlaceholder: "Vorname (optional)",
    newsletterFreqDaily: "Täglich (7 Uhr)",
    newsletterFreqWeekly: "Wöchentlich",
    newsletterRegionsLabel: "Regionen",
    newsletterSubmit: "Kostenlos abonnieren",
    newsletterSubmitting: "Wird gespeichert…",
    newsletterSuccessTitle: "Anmeldung bestätigt",
    newsletterSuccessDesc:
      "Vielen Dank! Ihre Einstellungen wurden sicher in Firebase gespeichert.",
    newsletterEmailSentNote:
      "Eine Willkommens-E-Mail mit den heutigen Schlagzeilen wurde über Brevo versendet.",
    newsletterEmailPendingNote:
      "Der automatische E-Mail-Versand über Brevo startet, sobald die Serverdaten eingerichtet sind.",
    newsletterPrivacyNote:
      "Kein Passwort, keine Werbung. Ihre E-Mail-Adresse bleibt privat.",

    backHome: "Zurück zu den Nachrichten",
    footerMission:
      "Offene Live-Plattform mit Volltext-Leser, Videos, Terminen und Regierungsübersicht für Benin und Westafrika.",
    footerFaq: "FAQ",
    footerPrivacy: "Datenschutz",
    footerContact: "Kontakt",
    footerCopyright: "© 2026 BéninActu. Alle Inhalte bleiben Eigentum der jeweiligen Herausgeber.",

    errorGeneric: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.",
  },
  es: {
    navNews: "Noticias",
    navCritical: "Crítico",
    navVideos: "Vídeos",
    navEvents: "Eventos",
    navGovernments: "Gobiernos",
    navNewsletter: "Boletín",

    heroKicker: "Benín & África Occidental · Edición en vivo",
    heroTitle: "Lo esencial de Benín y la subregión, claro y sin ruido.",
    heroSubtitle:
      "Noticias verificadas, lectura directa integrada, vídeos y Shorts oficiales, agenda 2027 y directorio de gobiernos de África Occidental.",
    heroPrimaryCta: "Ver noticias",
    heroSecondaryCta: "Casos críticos",
    liveRefresh: "Actualizar",
    liveRefreshing: "Actualizando…",
    lastUpdated: "Actualizado a las",
    filteringLoader: "Consultando todas las fuentes en directo…",
    searchPlaceholder: "Buscar un tema, ciudad o país…",
    themeLight: "Claro",
    themeDark: "Oscuro",
    ambientPause: "Pausar vídeo ambiental",
    ambientPlay: "Reproducir vídeo ambiental",

    allRegions: "Toda África Occidental",
    allCategories: "Todas",
    latestSectionTitle: "Noticias en directo",
    savedTabLabel: "Guardados",
    noArticlesTitle: "No hay noticias para este filtro",
    noArticlesDesc:
      "Actualiza el flujo en directo para consultar todos los medios de Benín y África Occidental.",
    loadLiveBtn: "Cargar noticias",
    readHere: "Leer aquí",
    readOriginal: "Fuente original",
    imageUnavailable: "Imagen no disponible",
    whyItMattersLabel: "Por qué importa",
    saveArticle: "Guardar",
    savedArticle: "Guardado",
    removedSaved: "Eliminado de guardados",
    minRead: "min",

    readerLoading: "Cargando artículo completo…",
    readerFallbackNote:
      "Este editor restringe la lectura completa integrada. Puedes abrir el enlace original aquí abajo.",
    readerClose: "Cerrar",
    readerShare: "Copiar enlace",
    readerCopied: "Enlace copiado",
    readerBy: "Por",

    criticalKicker: "Seguimiento prioritario · Hechos mayores",
    criticalTitle: "Casos críticos y alertas mayores",
    criticalSubtitle:
      "Crisis de seguridad, cambios institucionales, emergencias y grandes noticias económicas detectadas automáticamente.",
    criticalSeverityLabel: "Prioridad",
    criticalEmpty: "No hay alertas críticas en la selección actual.",

    videosKicker: "Televisión y formatos cortos",
    videosTitle: "Vídeos y Shorts",
    videosSubtitle:
      "Reportajes, informativos y Shorts directamente desde cadenas oficiales de Benín y medios internacionales.",
    videosTabAll: "Todos",
    videosTabFull: "Vídeos",
    videosTabShorts: "Shorts",
    videosShortBadge: "Short",
    videosWatchBtn: "Ver",
    videosOpenYoutube: "Abrir en YouTube",
    videosEmpty: "No hay vídeos disponibles por el momento.",

    eventsKicker: "Agenda cultural, económica y diplomática",
    eventsTitle: "Próximos eventos",
    eventsSubtitle:
      "Festivales, cumbres y foros destacados en Benín y África Occidental.",
    eventsFeaturedLabel: "Destacado · Agenda 2027",
    eventsOpenBtn: "Ver detalles",

    govKicker: "Instituciones de África Occidental · Diciembre 2026",
    govTitle: "Gobiernos y Líderes",
    govSubtitle:
      "Directorio de los jefes de Estado y de gobierno en ejercicio en Benín, la CEDEAO y el Sahel.",
    govCapitalLabel: "Capital",
    govCurrencyLabel: "Moneda",
    govBlocLabel: "Bloque regional",
    govSinceLabel: "En el cargo desde",

    radarKicker: "Análisis comparado",
    radarTitle: "Radar de Convergencia Regional",
    radarSubtitle:
      "Compara cómo Cotonú, Lomé, Lagos, Accra y Abiyán abordan un mismo tema económico o político.",
    radarPlaceholder: "Ej.: Corredor Cotonú-Lagos, precios del combustible, reforma digital…",
    radarAnalyzeBtn: "Comparar enfoques",
    radarAnalyzing: "Analizando…",
    radarConsensus: "Consenso regional",
    radarBeninLens: "Enfoque de Benín",
    radarNeighbors: "Miradas de la región",
    radarTakeaway: "Conclusión práctica",
    radarSuggestedLabel: "Temas sugeridos",
    radarLockedTitle: "Bloqueado temporalmente",
    radarLockedDesc:
      "Este módulo utiliza inteligencia artificial, que aún no está habilitada en la plataforma.",
    radarLockedBadge: "No disponible",

    newsletterKicker: "Gratis · Sin crear cuenta",
    newsletterTitle: "Recibe lo esencial cada mañana",
    newsletterSubtitle:
      "Un resumen verificado de Benín y la región directamente en tu correo en francés, inglés, alemán o español.",
    newsletterEmailPlaceholder: "tu@email.com",
    newsletterNamePlaceholder: "Nombre (opcional)",
    newsletterFreqDaily: "Diario (7 h)",
    newsletterFreqWeekly: "Semanal",
    newsletterRegionsLabel: "Regiones",
    newsletterSubmit: "Suscribirse gratis",
    newsletterSubmitting: "Guardando…",
    newsletterSuccessTitle: "Suscripción confirmada",
    newsletterSuccessDesc:
      "¡Gracias! Tus preferencias se han guardado en Firebase de forma segura.",
    newsletterEmailSentNote:
      "Acabamos de enviarte un correo de bienvenida con los titulares de hoy mediante Brevo.",
    newsletterEmailPendingNote:
      "El envío automático mediante Brevo se activará cuando se configuren las credenciales del servidor.",
    newsletterPrivacyNote:
      "Sin contraseña ni spam. Tu correo permanece privado.",

    backHome: "Volver a noticias",
    footerMission:
      "Plataforma abierta de noticias en directo, lectura integrada, vídeos y seguimiento institucional para Benín y África Occidental.",
    footerFaq: "FAQ",
    footerPrivacy: "Privacidad",
    footerContact: "Contacto",
    footerCopyright: "© 2026 BéninActu. Todos los contenidos pertenecen a sus editores originales.",

    errorGeneric: "Ha ocurrido un error. Inténtalo de nuevo.",
  },
};

export const categoryLabelsByLang: Record<Lang, Record<string, string>> = {
  fr: {
    all: "Toutes",
    politique: "Politique",
    economie: "Économie",
    societe: "Société",
    culture: "Culture",
    technologie: "Technologie",
    sante: "Santé",
    sport: "Sport",
    international: "International",
  },
  en: {
    all: "All",
    politique: "Politics",
    economie: "Economy",
    societe: "Society",
    culture: "Culture",
    technologie: "Tech",
    sante: "Health",
    sport: "Sport",
    international: "International",
  },
  de: {
    all: "Alle",
    politique: "Politik",
    economie: "Wirtschaft",
    societe: "Gesellschaft",
    culture: "Kultur",
    technologie: "Tech",
    sante: "Gesundheit",
    sport: "Sport",
    international: "International",
  },
  es: {
    all: "Todas",
    politique: "Política",
    economie: "Economía",
    societe: "Sociedad",
    culture: "Cultura",
    technologie: "Tecnología",
    sante: "Salud",
    sport: "Deporte",
    international: "Internacional",
  },
};

export const regionLabelsByLang: Record<Lang, Record<string, string>> = {
  fr: {
    all: "Toute la sous-région",
    benin: "Bénin",
    togo: "Togo",
    nigeria: "Nigeria",
    ghana: "Ghana",
    "cote-divoire": "Côte d'Ivoire",
    senegal: "Sénégal",
    cedeao: "CEDEAO",
  },
  en: {
    all: "All West Africa",
    benin: "Benin",
    togo: "Togo",
    nigeria: "Nigeria",
    ghana: "Ghana",
    "cote-divoire": "Côte d'Ivoire",
    senegal: "Senegal",
    cedeao: "ECOWAS",
  },
  de: {
    all: "Ganz Westafrika",
    benin: "Benin",
    togo: "Togo",
    nigeria: "Nigeria",
    ghana: "Ghana",
    "cote-divoire": "Elfenbeinküste",
    senegal: "Senegal",
    cedeao: "ECOWAS",
  },
  es: {
    all: "Toda África Occidental",
    benin: "Benín",
    togo: "Togo",
    nigeria: "Nigeria",
    ghana: "Ghana",
    "cote-divoire": "Costa de Marfil",
    senegal: "Senegal",
    cedeao: "CEDEAO",
  },
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "fr" || saved === "en" || saved === "de" || saved === "es") return saved;
    } catch {
      // ignore
    }
    return "fr";
  });

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
