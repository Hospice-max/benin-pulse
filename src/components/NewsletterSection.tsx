import { useState } from "react";
import { Check, Loader2, Mail } from "lucide-react";
import { useLanguage, regionLabelsByLang } from "@/lib/i18n";
import { useToast } from "@/hooks/use-toast";
import {
  subscribeToNewsletter,
  type NewsletterSubscribeResult,
} from "@/lib/newsService";

const REGION_OPTIONS = ["benin", "togo", "nigeria", "ghana", "cote-divoire", "senegal", "cedeao"];

export const NewsletterSection = () => {
  const { lang, t } = useLanguage();
  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
  const [regions, setRegions] = useState<string[]>(["benin", "cedeao"]);
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<NewsletterSubscribeResult | null>(null);

  const toggleRegion = (reg: string) => {
    setRegions((prev) =>
      prev.includes(reg)
        ? prev.length > 1
          ? prev.filter((r) => r !== reg)
          : prev
        : [...prev, reg]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const result = await subscribeToNewsletter({
        email,
        name,
        language: lang,
        frequency,
        regions,
      });
      setDeliveryStatus(result);
      setSubscribed(true);
      toast({
        title: t.newsletterSuccessTitle,
        description: result.emailSent
          ? t.newsletterEmailSentNote
          : t.newsletterSuccessDesc,
      });
      setEmail("");
      setName("");
    } catch (err) {
      toast({
        title: t.errorGeneric,
        description: err instanceof Error ? err.message : t.errorGeneric,
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="newsletter" className="scroll-mt-24">
      <div className="glass-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-medium text-primary">{t.newsletterKicker}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground leading-tight">
            {t.newsletterTitle}
          </h2>
          <p className="text-[15px] leading-relaxed text-muted-foreground max-w-lg">
            {t.newsletterSubtitle}
          </p>
          <p className="text-xs text-muted-foreground pt-2">
            {t.newsletterPrivacyNote}
          </p>
        </div>

        <div className="lg:col-span-6">
          {subscribed ? (
            <div className="glass-panel-subtle rounded-2xl p-8 text-center space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-primary/15 text-primary mx-auto flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-foreground">
                {t.newsletterSuccessTitle}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
                {t.newsletterSuccessDesc}
              </p>
              {deliveryStatus && (
                <p className="text-xs text-foreground/80 leading-relaxed max-w-sm mx-auto pt-1">
                  {deliveryStatus.emailSent
                    ? t.newsletterEmailSentNote
                    : t.newsletterEmailPendingNote}
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  setSubscribed(false);
                  setDeliveryStatus(null);
                }}
                className="text-xs font-medium text-primary hover:underline pt-2"
              >
                {t.newsletterSubmit}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass-panel-subtle rounded-2xl p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative sm:col-span-2">
                  <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.newsletterEmailPlaceholder}
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-background/75 border border-border/80 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                <input
                  type="text"
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.newsletterNamePlaceholder}
                  className="w-full h-11 px-4 rounded-xl bg-background/75 border border-border/80 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                />

                <div className="glass-panel-subtle p-1 rounded-xl flex items-center gap-1 bg-background/50">
                  <button
                    type="button"
                    onClick={() => setFrequency("daily")}
                    className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      frequency === "daily"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t.newsletterFreqDaily}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency("weekly")}
                    className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      frequency === "weekly"
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t.newsletterFreqWeekly}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground mb-2">
                  {t.newsletterRegionsLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {REGION_OPTIONS.map((reg) => {
                    const active = regions.includes(reg);
                    return (
                      <button
                        key={reg}
                        type="button"
                        onClick={() => toggleRegion(reg)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors border ${
                          active
                            ? "bg-primary/10 border-primary/40 text-primary"
                            : "bg-background/40 border-border/60 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {regionLabelsByLang[lang][reg]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-12 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.newsletterSubmitting}</span>
                  </>
                ) : (
                  <span>{t.newsletterSubmit}</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
