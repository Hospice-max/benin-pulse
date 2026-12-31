import { useLanguage, type Lang } from "@/lib/i18n";

interface GovernmentLeader {
  code: string;
  country: Record<Lang, string>;
  leader: string;
  role: Record<Lang, string>;
  capital: string;
  currency: string;
  bloc: string;
  since: string;
  initials: string;
  flagColors: [string, string, string];
  verticalFlag?: boolean;
  hasStar?: boolean;
}

const LEADERS: GovernmentLeader[] = [
  {
    code: "BJ",
    country: { fr: "Bénin", en: "Benin", de: "Benin", es: "Benín" },
    leader: "Romuald Wadagni",
    role: {
      fr: "Président de la République",
      en: "President of the Republic",
      de: "Präsident der Republik",
      es: "Presidente de la República",
    },
    capital: "Porto-Novo / Cotonou",
    currency: "XOF (FCFA)",
    bloc: "CEDEAO · UEMOA",
    since: "Mai 2026",
    initials: "RW",
    flagColors: ["#008751", "#FCD116", "#E8112D"],
    verticalFlag: true,
  },
  {
    code: "TG",
    country: { fr: "Togo", en: "Togo", de: "Togo", es: "Togo" },
    leader: "Faure Gnassingbé",
    role: {
      fr: "Président du Conseil des ministres",
      en: "President of the Council of Ministers",
      de: "Vorsitzender des Ministerrates",
      es: "Presidente del Consejo de Ministros",
    },
    capital: "Lomé",
    currency: "XOF (FCFA)",
    bloc: "CEDEAO · UEMOA",
    since: "2005 / 2025",
    initials: "FG",
    flagColors: ["#006A4E", "#FFCE00", "#D21034"],
  },
  {
    code: "NG",
    country: { fr: "Nigeria", en: "Nigeria", de: "Nigeria", es: "Nigeria" },
    leader: "Bola Tinubu",
    role: {
      fr: "Président de la République fédérale",
      en: "President of the Federal Republic",
      de: "Präsident der Bundesrepublik",
      es: "Presidente de la República Federal",
    },
    capital: "Abuja",
    currency: "NGN (Naira)",
    bloc: "CEDEAO",
    since: "Mai 2023",
    initials: "BT",
    flagColors: ["#008751", "#FFFFFF", "#008751"],
    verticalFlag: true,
  },
  {
    code: "GH",
    country: { fr: "Ghana", en: "Ghana", de: "Ghana", es: "Ghana" },
    leader: "John Dramani Mahama",
    role: {
      fr: "Président de la République",
      en: "President of the Republic",
      de: "Präsident der Republik",
      es: "Presidente de la República",
    },
    capital: "Accra",
    currency: "GHS (Cedi)",
    bloc: "CEDEAO",
    since: "Jan. 2025",
    initials: "JM",
    flagColors: ["#CF0921", "#FCD20F", "#006B3D"],
    hasStar: true,
  },
  {
    code: "CI",
    country: {
      fr: "Côte d'Ivoire",
      en: "Côte d'Ivoire",
      de: "Elfenbeinküste",
      es: "Costa de Marfil",
    },
    leader: "Alassane Ouattara",
    role: {
      fr: "Président de la République",
      en: "President of the Republic",
      de: "Präsident der Republik",
      es: "Presidente de la República",
    },
    capital: "Yamoussoukro / Abidjan",
    currency: "XOF (FCFA)",
    bloc: "CEDEAO · UEMOA",
    since: "Déc. 2010",
    initials: "AO",
    flagColors: ["#F77F00", "#FFFFFF", "#009E60"],
    verticalFlag: true,
  },
  {
    code: "SN",
    country: { fr: "Sénégal", en: "Senegal", de: "Senegal", es: "Senegal" },
    leader: "Bassirou Diomaye Faye",
    role: {
      fr: "Président de la République",
      en: "President of the Republic",
      de: "Präsident der Republik",
      es: "Presidente de la República",
    },
    capital: "Dakar",
    currency: "XOF (FCFA)",
    bloc: "CEDEAO · UEMOA",
    since: "Avr. 2024",
    initials: "DF",
    flagColors: ["#00853F", "#FDEF42", "#E31B23"],
    verticalFlag: true,
    hasStar: true,
  },
  {
    code: "BF",
    country: {
      fr: "Burkina Faso",
      en: "Burkina Faso",
      de: "Burkina Faso",
      es: "Burkina Faso",
    },
    leader: "Ibrahim Traoré",
    role: {
      fr: "Président de la Transition",
      en: "Transition President",
      de: "Übergangspräsident",
      es: "Presidente de la Transición",
    },
    capital: "Ouagadougou",
    currency: "XOF (FCFA)",
    bloc: "AES",
    since: "Sept. 2022",
    initials: "IT",
    flagColors: ["#EF2B2D", "#009E49", "#009E49"],
    hasStar: true,
  },
  {
    code: "NE",
    country: { fr: "Niger", en: "Niger", de: "Niger", es: "Níger" },
    leader: "Abdourahamane Tiani",
    role: {
      fr: "Chef de l'État / Président",
      en: "Head of State / President",
      de: "Staatschef / Präsident",
      es: "Jefe de Estado / Presidente",
    },
    capital: "Niamey",
    currency: "XOF (FCFA)",
    bloc: "AES",
    since: "Juil. 2023",
    initials: "AT",
    flagColors: ["#E05206", "#FFFFFF", "#0DB02B"],
  },
  {
    code: "ML",
    country: { fr: "Mali", en: "Mali", de: "Mali", es: "Malí" },
    leader: "Assimi Goïta",
    role: {
      fr: "Président de la Transition",
      en: "Transition President",
      de: "Übergangspräsident",
      es: "Presidente de la Transición",
    },
    capital: "Bamako",
    currency: "XOF (FCFA)",
    bloc: "AES",
    since: "Mai 2021",
    initials: "AG",
    flagColors: ["#14B53A", "#FCD116", "#CE1126"],
    verticalFlag: true,
  },
];

const FlagEmblem = ({ leader }: { leader: GovernmentLeader }) => (
  <svg
    viewBox="0 0 36 24"
    aria-hidden="true"
    className="w-9 h-6 rounded-md overflow-hidden shadow-sm border border-black/10 shrink-0"
  >
    {leader.code === "BJ" ? (
      <>
        <rect x="0" y="0" width="14" height="24" fill={leader.flagColors[0]} />
        <rect x="14" y="0" width="22" height="12" fill={leader.flagColors[1]} />
        <rect x="14" y="12" width="22" height="12" fill={leader.flagColors[2]} />
      </>
    ) : leader.verticalFlag ? (
      <>
        <rect x="0" y="0" width="12" height="24" fill={leader.flagColors[0]} />
        <rect x="12" y="0" width="12" height="24" fill={leader.flagColors[1]} />
        <rect x="24" y="0" width="12" height="24" fill={leader.flagColors[2]} />
      </>
    ) : (
      <>
        <rect x="0" y="0" width="36" height="8" fill={leader.flagColors[0]} />
        <rect x="0" y="8" width="36" height="8" fill={leader.flagColors[1]} />
        <rect x="0" y="16" width="36" height="8" fill={leader.flagColors[2]} />
      </>
    )}
    {leader.hasStar && (
      <circle
        cx="18"
        cy="12"
        r="2.4"
        fill={leader.code === "GH" ? "#111111" : leader.code === "BF" ? "#FCD116" : leader.flagColors[0]}
      />
    )}
  </svg>
);

export const GovernmentsSection = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="gouvernements" className="scroll-mt-24 space-y-6">
      <div className="max-w-3xl space-y-2">
        <p className="text-xs font-medium text-primary">{t.govKicker}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          {t.govTitle}
        </h2>
        <p className="text-[15px] leading-relaxed text-muted-foreground">
          {t.govSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {LEADERS.map((item) => {
          const isBenin = item.code === "BJ";
          return (
            <article
              key={item.code}
              className={`glass-panel rounded-3xl p-6 flex flex-col justify-between gap-5 ${
                isBenin ? "ring-1 ring-primary/35" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary font-display text-lg font-semibold flex items-center justify-center shrink-0">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      {item.country[lang]}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-foreground leading-snug truncate">
                      {item.leader}
                    </h3>
                    <p className="text-xs text-primary mt-0.5">{item.role[lang]}</p>
                  </div>
                </div>
                <FlagEmblem leader={item} />
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-4 border-t border-border/60 text-xs">
                <div>
                  <dt className="text-muted-foreground">{t.govCapitalLabel}</dt>
                  <dd className="font-medium text-foreground mt-0.5">{item.capital}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t.govCurrencyLabel}</dt>
                  <dd className="font-medium text-foreground mt-0.5 tabular-nums">
                    {item.currency}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t.govBlocLabel}</dt>
                  <dd className="font-medium text-foreground mt-0.5">{item.bloc}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">{t.govSinceLabel}</dt>
                  <dd className="font-medium text-foreground mt-0.5 tabular-nums">
                    {item.since}
                  </dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
    </section>
  );
};
