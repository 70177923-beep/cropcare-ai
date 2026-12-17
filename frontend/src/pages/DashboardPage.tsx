import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Droplets,
  Eye,
  History,
  MessageSquare,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { cropGuides } from "../data/cropGuides";
import { fetchScanHistory } from "../lib/scansApi";
import { CropGuideCard } from "../components/guides/CropGuideCard";
import { Alert } from "../components/ui/Alert";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";

export function DashboardPage() {
  const { t, language } = useLanguage();
  const { user, session, profile } = useAuth();
  const [scanCount, setScanCount] = useState<number | null>(null);

  useEffect(() => {
    if (!session?.access_token) {
      return;
    }

    let active = true;
    fetchScanHistory(session.access_token, 50)
      .then((res) => {
        if (active) setScanCount(res.total);
      })
      .catch(() => {
        // Keep null if backend is offline or migration not yet applied
      });

    return () => {
      active = false;
    };
  }, [session?.access_token]);

  const farmerName =
    profile?.fullName ||
    (typeof user?.user_metadata?.full_name === "string" &&
      user.user_metadata.full_name.trim()) ||
    t.dashboard.defaultFarmerName;

  const provinceLabels: Record<string, string> = {
    punjab: t.provinces.punjab,
    sindh: t.provinces.sindh,
    kpk: t.provinces.kpk,
    balochistan: t.provinces.balochistan,
    gilgit_baltistan: t.provinces.gilgitBaltistan,
    azad_kashmir: t.provinces.azadKashmir,
    islamabad: t.provinces.islamabad,
  };

  const displayProvince = profile?.province
    ? provinceLabels[profile.province] ?? profile.province
    : t.common.notSet;

  const displayLanguage =
    (profile?.preferredLanguage ?? language) === "ur"
      ? t.common.urdu
      : t.common.english;

  const stats = [
    {
      label: t.dashboard.stats.cropsTrackedLabel,
      value: t.dashboard.stats.cropsTrackedValue,
      hint: t.dashboard.stats.cropsTrackedHint,
    },
    {
      label: t.dashboard.stats.totalScansLabel,
      value: scanCount !== null ? String(scanCount) : "0",
      hint: t.dashboard.modules.historyDesc,
    },
    {
      label: t.dashboard.stats.assistantLabel,
      value: t.dashboard.stats.assistantValue,
      hint: t.dashboard.stats.assistantHint,
    },
  ];

  const fieldTips = [
    {
      icon: Eye,
      title: t.dashboard.tips.tip1Title,
      description: t.dashboard.tips.tip1Desc,
    },
    {
      icon: ShieldCheck,
      title: t.dashboard.tips.tip2Title,
      description: t.dashboard.tips.tip2Desc,
    },
    {
      icon: Droplets,
      title: t.dashboard.tips.tip3Title,
      description: t.dashboard.tips.tip3Desc,
    },
  ];

  const workspaceModules = [
    {
      icon: Camera,
      title: t.dashboard.modules.detectTitle,
      description: t.dashboard.modules.detectDesc,
      badge: t.dashboard.readyBadge,
      isActive: true,
      to: "/detect",
    },
    {
      icon: History,
      title: t.dashboard.modules.historyTitle,
      description: t.dashboard.modules.historyDesc,
      badge: t.dashboard.readyBadge,
      isActive: true,
      to: "/scans",
    },
    {
      icon: MessageSquare,
      title: t.dashboard.modules.assistantTitle,
      description: t.dashboard.modules.assistantDesc,
      badge: t.dashboard.comingNextBadge,
      isActive: false,
      to: null,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Welcome header */}
      <section className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-800 to-emerald-700 p-6 text-start text-white shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-emerald-50">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.common.phaseBadge}</span>
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t.dashboard.welcomePrefix} {farmerName}
            </h1>
            <p className="max-w-2xl text-sm text-emerald-100 sm:text-base">
              {t.dashboard.subtitle}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link to="/detect">
                <Button
                  variant="secondary"
                  size="sm"
                  className="border-0 bg-white text-emerald-900 hover:bg-emerald-50"
                >
                  <span className="inline-flex items-center gap-2">
                    <Camera className="h-4 w-4" aria-hidden="true" />
                    <span>{t.scans.newScanButton}</span>
                    <ArrowRight
                      className="h-4 w-4 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </span>
                </Button>
              </Link>
              <Link to="/scans">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <span className="inline-flex items-center gap-2">
                    <History className="h-4 w-4" aria-hidden="true" />
                    <span>{t.scans.viewHistory}</span>
                  </span>
                </Button>
              </Link>
              <Link to="/guides">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>{t.dashboard.viewAllGuides}</span>
                  </span>
                </Button>
              </Link>
            </div>
          </div>

          <div className="shrink-0 rounded-xl bg-white/10 px-5 py-4 backdrop-blur-sm">
            <p className="text-xs font-medium text-emerald-100">
              {t.dashboard.accountStatusLabel}
            </p>
            <div className="mt-1 flex items-center gap-2 text-sm font-bold text-white">
              <CheckCircle2
                className="h-4 w-4 text-emerald-300"
                aria-hidden="true"
              />
              <span>{t.dashboard.accountVerified}</span>
            </div>
            <p className="mt-0.5 text-xs text-emerald-100/90">
              {t.dashboard.sessionActive}
            </p>
          </div>
        </div>
      </section>

      {/* Four Crop Guide Cards */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 text-start sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold text-stone-900 sm:text-2xl">
              {t.dashboard.guidesSectionHeading}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {t.dashboard.guidesSectionSubheading}
            </p>
          </div>
          <Link to="/guides" className="shrink-0">
            <Button variant="outline" size="sm">
              <span className="inline-flex items-center gap-1.5">
                <span>{t.dashboard.viewAllGuides}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </span>
            </Button>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cropGuides.map((guide) => (
            <CropGuideCard
              key={guide.id}
              guide={guide}
              ctaLabel={t.dashboard.readGuide}
            />
          ))}
        </div>
      </section>

      {/* Summary metrics + Profile */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5 text-start">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-extrabold text-emerald-800">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs text-stone-600">{stat.hint}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="lg:col-span-4">
          <CardHeader className="py-4 text-start">
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <CardTitle className="text-base">
                {t.dashboard.profileCardTitle}
              </CardTitle>
            </div>
            <CardDescription>{t.dashboard.profileCardDesc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 py-4 text-start text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-stone-500">{t.dashboard.emailLabel}</span>
              <span className="truncate font-medium text-stone-900" dir="ltr">
                {user?.email ?? t.common.notSet}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-stone-500">{t.dashboard.provinceLabel}</span>
              <span className="font-medium text-stone-900">{displayProvince}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-stone-500">{t.dashboard.languageLabel}</span>
              <span className="font-medium text-stone-900">{displayLanguage}</span>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Practical field care tips */}
      <section className="space-y-4">
        <div className="text-start">
          <h2 className="text-xl font-bold text-stone-900">
            {t.dashboard.tipsHeading}
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            {t.dashboard.tipsSubheading}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {fieldTips.map((tip) => {
            const Icon = tip.icon;
            return (
              <Card key={tip.title}>
                <CardContent className="flex items-start gap-3.5 p-5 text-start">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-stone-900">
                      {tip.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-stone-600 sm:text-sm">
                      {tip.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Workspace AI Modules */}
      <section className="space-y-4">
        <div className="text-start">
          <h2 className="text-xl font-bold text-stone-900">
            {t.dashboard.modulesHeading}
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            {t.dashboard.modulesSubheading}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {workspaceModules.map((mod) => {
            const Icon = mod.icon;
            const content = (
              <Card
                className={
                  mod.isActive
                    ? "h-full border-emerald-200/80 transition-shadow hover:shadow-md"
                    : "h-full"
                }
              >
                <CardContent className="flex items-start gap-4 p-6 text-start">
                  <span
                    className={[
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                      mod.isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-stone-100 text-stone-700",
                    ].join(" ")}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-stone-900">
                        {mod.title}
                      </h3>
                      <Badge variant={mod.isActive ? "emerald" : "stone"}>
                        {mod.badge}
                      </Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-stone-600">
                      {mod.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );

            return mod.to ? (
              <Link key={mod.title} to={mod.to} className="block h-full">
                {content}
              </Link>
            ) : (
              <div key={mod.title} className="h-full">
                {content}
              </div>
            );
          })}
        </div>
      </section>

      <Alert variant="info" title={t.dashboard.nextStepsTitle}>
        {t.dashboard.nextStepsBody}
      </Alert>
    </div>
  );
}
