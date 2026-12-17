import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import type { CropGuideData } from "../../types/cropGuide";
import { Button } from "../ui/Button";
import { Card, CardContent } from "../ui/Card";
import { CropIcon } from "./CropIcon";

interface CropGuideCardProps {
  guide: CropGuideData;
  ctaLabel: string;
}

export function CropGuideCard({ guide, ctaLabel }: CropGuideCardProps) {
  const { language, t } = useLanguage();

  return (
    <Card className={`flex h-full flex-col transition-shadow hover:shadow-md ${guide.theme.borderAccent}`}>
      <CardContent className="flex flex-1 flex-col justify-between gap-5 p-6 text-start">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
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
            <h3 className="text-lg font-bold text-stone-900">
              {guide.name[language]}
            </h3>
            <p className="text-xs italic text-stone-500" dir="ltr">
              {guide.scientificName}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-stone-600">
            {guide.shortSummary[language]}
          </p>

          <div className="rounded-xl bg-stone-50 p-3 text-xs text-stone-700">
            <div className="flex items-center gap-1.5 font-semibold text-stone-800">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{t.guides.sowingWindowLabel}</span>
            </div>
            <p className="mt-1 leading-relaxed text-stone-600">
              {guide.sowingWindow[language]}
            </p>
          </div>
        </div>

        <Link to={guide.route} className="block pt-1">
          <Button variant="secondary" fullWidth>
            <span className="inline-flex items-center gap-2">
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </span>
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
