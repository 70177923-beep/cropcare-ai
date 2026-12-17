import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  History,
  MessageSquare,
  ShieldCheck,
  Sprout,
  Wheat,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";

export function LandingPage() {
  const { t } = useLanguage();
  const { user } = useAuth();

  const featureCards = [
    {
      icon: Camera,
      title: t.landing.features.detectionTitle,
      description: t.landing.features.detectionDesc,
      accent: "bg-emerald-50 text-emerald-700",
    },
    {
      icon: MessageSquare,
      title: t.landing.features.assistantTitle,
      description: t.landing.features.assistantDesc,
      accent: "bg-teal-50 text-teal-700",
    },
    {
      icon: BookOpen,
      title: t.landing.features.guidesTitle,
      description: t.landing.features.guidesDesc,
      accent: "bg-amber-50 text-amber-700",
    },
    {
      icon: History,
      title: t.landing.features.historyTitle,
      description: t.landing.features.historyDesc,
      accent: "bg-stone-100 text-stone-700",
    },
  ];

  const steps = [
    {
      title: t.landing.steps.step1Title,
      description: t.landing.steps.step1Desc,
    },
    {
      title: t.landing.steps.step2Title,
      description: t.landing.steps.step2Desc,
    },
    {
      title: t.landing.steps.step3Title,
      description: t.landing.steps.step3Desc,
    },
  ];

  return (
    <div>
      {/* Hero section */}
      <section className="border-b border-stone-200 bg-gradient-to-b from-emerald-50/80 via-white to-stone-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 text-start lg:col-span-7">
              <Badge variant="emerald">
                <Sprout className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.landing.badge}</span>
              </Badge>

              <h1 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
                {t.landing.heroTitle}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
                {t.landing.heroSubtitle}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {user ? (
                  <Link to="/dashboard">
                    <Button size="lg" fullWidth className="sm:w-auto">
                      <span className="inline-flex items-center gap-2">
                        <span>{t.landing.primaryCtaLoggedIn}</span>
                        <ArrowRight
                          className="h-4 w-4 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </span>
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/signup">
                      <Button size="lg" fullWidth className="sm:w-auto">
                        <span className="inline-flex items-center gap-2">
                          <span>{t.landing.primaryCtaLoggedOut}</span>
                          <ArrowRight
                            className="h-4 w-4 rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </span>
                      </Button>
                    </Link>
                    <Link to="/login">
                      <Button
                        variant="outline"
                        size="lg"
                        fullWidth
                        className="sm:w-auto"
                      >
                        {t.landing.secondaryCtaLoggedOut}
                      </Button>
                    </Link>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-stone-600 sm:text-sm">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <span>{t.landing.trustNote}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card className="border-emerald-200/80 bg-white">
                <CardContent className="space-y-5 p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-700 text-white">
                      <Wheat className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div className="text-start">
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                        {t.landing.cropsLabel}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-stone-900">
                        {t.landing.cropsList}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl bg-stone-50 p-4 text-start text-sm text-stone-700">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{t.landing.features.detectionTitle}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{t.landing.features.assistantTitle}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{t.landing.features.guidesTitle}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{t.landing.features.historyTitle}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="max-w-2xl text-start">
          <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
            {t.landing.featuresHeading}
          </h2>
          <p className="mt-2 text-sm text-stone-600 sm:text-base">
            {t.landing.featuresSubheading}
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featureCards.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="h-full">
                <CardContent className="flex h-full flex-col gap-3 p-6 text-start">
                  <span
                    className={[
                      "flex h-11 w-11 items-center justify-center rounded-xl",
                      item.accent,
                    ].join(" ")}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-stone-600">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="max-w-2xl text-start">
            <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              {t.landing.howItWorksHeading}
            </h2>
            <p className="mt-2 text-sm text-stone-600 sm:text-base">
              {t.landing.howItWorksSubheading}
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-6 text-start"
              >
                <h3 className="text-base font-bold text-emerald-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-emerald-800 px-6 py-8 text-start text-white shadow-sm sm:flex-row sm:items-center sm:px-10">
          <div className="max-w-xl space-y-1.5">
            <h2 className="text-xl font-bold sm:text-2xl">
              {t.landing.bottomCtaTitle}
            </h2>
            <p className="text-sm text-emerald-100 sm:text-base">
              {t.landing.bottomCtaDesc}
            </p>
          </div>
          <Link to={user ? "/dashboard" : "/signup"} className="w-full sm:w-auto">
            <Button
              variant="secondary"
              size="lg"
              fullWidth
              className="border-0 bg-white text-emerald-900 hover:bg-emerald-50 sm:w-auto"
            >
              {user
                ? t.landing.primaryCtaLoggedIn
                : t.landing.primaryCtaLoggedOut}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
