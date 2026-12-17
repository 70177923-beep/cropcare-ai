import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  CloudSun,
  Droplets,
  Layers,
  PhoneCall,
  ShieldAlert,
  Sprout,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { cropGuides } from "../../data/cropGuides";
import type { CropGuideData } from "../../types/cropGuide";
import { Alert } from "../ui/Alert";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { CropIcon } from "./CropIcon";

interface CropGuideDetailTemplateProps {
  guide: CropGuideData;
}

export function CropGuideDetailTemplate({ guide }: CropGuideDetailTemplateProps) {
  const { language, t } = useLanguage();
  const { user } = useAuth();

  const otherGuides = cropGuides.filter((item) => item.id !== guide.id);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Top breadcrumb / return navigation */}
      <nav
        aria-label="Crop guide navigation"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Link to={user ? "/dashboard" : "/"}>
            <Button variant="outline" size="sm">
              <span className="inline-flex items-center gap-1.5">
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{user ? t.guides.backToDashboard : t.guides.backToHome}</span>
              </span>
            </Button>
          </Link>

          <Link to="/guides">
            <Button variant="ghost" size="sm">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{t.guides.allGuides}</span>
              </span>
            </Button>
          </Link>
        </div>

        {!user && (
          <Link to="/dashboard">
            <Button variant="secondary" size="sm">
              {t.nav.dashboard}
            </Button>
          </Link>
        )}
      </nav>

      {/* Crop header & key growing requirements */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 text-start lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={[
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
                  guide.theme.iconBg,
                  guide.theme.iconText,
                ].join(" ")}
              >
                <CropIcon cropId={guide.id} className="h-6 w-6" aria-hidden="true" />
              </span>
              <span
                className={[
                  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
                  guide.theme.badgeBg,
                  guide.theme.badgeText,
                ].join(" ")}
              >
                {guide.season[language]}
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
                {guide.name[language]}
              </h1>
              <p className="mt-1 text-sm italic text-stone-500" dir="ltr">
                {guide.scientificName}
              </p>
            </div>

            <p className="max-w-3xl text-sm leading-relaxed text-stone-700 sm:text-base">
              {guide.introduction[language]}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 border-t border-stone-100 pt-6 md:grid-cols-3">
          <div className="rounded-xl bg-stone-50 p-4 text-start">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-800">
              <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.guides.sowingWindowLabel}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              {guide.sowingWindow[language]}
            </p>
          </div>

          <div className="rounded-xl bg-stone-50 p-4 text-start">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-800">
              <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.guides.soilTypeLabel}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              {guide.soilType[language]}
            </p>
          </div>

          <div className="rounded-xl bg-stone-50 p-4 text-start">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-emerald-800">
              <CloudSun className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.guides.climateLabel}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">
              {guide.climateNote[language]}
            </p>
          </div>
        </div>
      </section>

      {/* Growth stages */}
      <section className="space-y-4">
        <h2 className="text-start text-xl font-bold text-stone-900 sm:text-2xl">
          {t.guides.growthStagesHeading}
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {guide.growthStages.map((stage) => (
            <Card key={stage.name.en} className="h-full">
              <CardContent className="space-y-2.5 p-5 text-start">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="emerald">{stage.timing[language]}</Badge>
                </div>
                <h3 className="text-base font-bold text-stone-900">
                  {stage.name[language]}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  {stage.focus[language]}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Water and Soil Care */}
      <section className="space-y-4">
        <h2 className="text-start text-xl font-bold text-stone-900 sm:text-2xl">
          {t.guides.waterAndSoilHeading}
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader className="py-4 text-start">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <Droplets className="h-5 w-5" aria-hidden="true" />
                </span>
                <CardTitle className="text-base">
                  {t.guides.waterCareTitle}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="py-4 text-start">
              <ul className="space-y-3 text-sm text-stone-700">
                {guide.waterCare.map((tip) => (
                  <li key={tip.en} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-sky-700"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{tip[language]}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="py-4 text-start">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Sprout className="h-5 w-5" aria-hidden="true" />
                </span>
                <CardTitle className="text-base">
                  {t.guides.soilCareTitle}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="py-4 text-start">
              <ul className="space-y-3 text-sm text-stone-700">
                {guide.soilCare.map((tip) => (
                  <li key={tip.en} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{tip[language]}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Common disease and pest awareness */}
      <section className="space-y-4">
        <div className="text-start">
          <h2 className="text-xl font-bold text-stone-900 sm:text-2xl">
            {t.guides.diseasesHeading}
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            {t.guides.diseasesSubheading}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {guide.diseasesAndPests.map((item) => (
            <Card key={item.name.en} className="h-full">
              <CardHeader className="py-4 text-start">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-base">
                    {item.name[language]}
                  </CardTitle>
                  <Badge variant={item.category === "disease" ? "amber" : "stone"}>
                    {item.category === "disease"
                      ? t.guides.diseaseBadge
                      : t.guides.pestBadge}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 py-4 text-start text-sm">
                <div>
                  <p className="font-semibold text-stone-900">
                    {t.guides.symptomsLabel}
                  </p>
                  <p className="mt-1 leading-relaxed text-stone-600">
                    {item.visibleSymptoms[language]}
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-50/70 p-3.5">
                  <p className="font-semibold text-emerald-900">
                    {t.guides.preventionLabel}
                  </p>
                  <p className="mt-1 leading-relaxed text-stone-700">
                    {item.prevention[language]}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Safe next steps & When to consult an expert */}
      <section className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader className="py-4 text-start">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              </span>
              <CardTitle className="text-base">
                {t.guides.safeStepsHeading}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="py-4 text-start">
            <ul className="space-y-3 text-sm text-stone-700">
              {guide.safeNextSteps.map((step) => (
                <li key={step.en} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{step[language]}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-amber-200/80">
          <CardHeader className="py-4 text-start">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <CardTitle className="text-base">
                {t.guides.consultExpertHeading}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="py-4 text-start">
            <ul className="space-y-3 text-sm text-stone-700">
              {guide.consultExpertWhen.map((reason) => (
                <li key={reason.en} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{reason[language]}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Responsible agronomy disclaimer */}
      <Alert variant="warning" title={t.guides.disclaimerTitle}>
        {t.guides.disclaimerBody}
      </Alert>

      {/* Quick switch to other crop guides */}
      <section className="space-y-3 border-t border-stone-200 pt-6 text-start">
        <h2 className="text-base font-bold text-stone-900">
          {t.guides.otherCropsHeading}
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {otherGuides.map((item) => (
            <Link
              key={item.id}
              to={item.route}
              className="flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
            >
              <div className="flex items-center gap-3">
                <span
                  className={[
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                    item.theme.iconBg,
                    item.theme.iconText,
                  ].join(" ")}
                >
                  <CropIcon cropId={item.id} className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-stone-900">
                    {item.name[language]}
                  </p>
                  <p className="text-xs text-stone-500">{item.season[language]}</p>
                </div>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-stone-500 rtl:rotate-180"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
