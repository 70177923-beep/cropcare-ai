import { useLanguage } from "../../contexts/LanguageContext";
import type { SeverityLevel } from "../../types/scan";

const severityStyles: Record<SeverityLevel, string> = {
  healthy: "bg-emerald-50 text-emerald-800 border-emerald-200",
  mild: "bg-sky-50 text-sky-800 border-sky-200",
  moderate: "bg-amber-50 text-amber-800 border-amber-200",
  severe: "bg-red-50 text-red-800 border-red-200",
  unknown: "bg-stone-100 text-stone-700 border-stone-200",
};

interface SeverityBadgeProps {
  severity: SeverityLevel;
  className?: string;
}

export function SeverityBadge({ severity, className = "" }: SeverityBadgeProps) {
  const { t } = useLanguage();

  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        severityStyles[severity] ?? severityStyles.unknown,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {t.scans.severities[severity] ?? t.scans.severities.unknown}
    </span>
  );
}
