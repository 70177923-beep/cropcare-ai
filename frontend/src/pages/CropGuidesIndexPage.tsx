import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { cropGuides } from "../data/cropGuides";
import { CropGuideCard } from "../components/guides/CropGuideCard";
import { Alert } from "../components/ui/Alert";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";

export function CropGuidesIndexPage() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to={user ? "/dashboard" : "/"}>
          <Button variant="outline" size="sm">
            <span className="inline-flex items-center gap-1.5">
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              <span>{user ? t.guides.backToDashboard : t.guides.backToHome}</span>
            </span>
          </Button>
        </Link>

        {!user && (
          <Link to="/dashboard">
            <Button variant="secondary" size="sm">
              {t.nav.dashboard}
            </Button>
          </Link>
        )}
      </div>

      <section className="space-y-3 text-start">
        <Badge variant="emerald">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.nav.guides}</span>
        </Badge>
        <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
          {t.guides.indexTitle}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
          {t.guides.indexSubtitle}
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cropGuides.map((guide) => (
          <CropGuideCard
            key={guide.id}
            guide={guide}
            ctaLabel={t.guides.readFullGuide}
          />
        ))}
      </section>

      <Alert variant="warning" title={t.guides.disclaimerTitle}>
        {t.guides.disclaimerBody}
      </Alert>
    </div>
  );
}
