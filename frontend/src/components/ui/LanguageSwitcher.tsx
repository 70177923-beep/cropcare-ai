import { Languages } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = "" }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.meta.languageLabel}
      className={[
        "inline-flex items-center rounded-xl border border-stone-200 bg-stone-100 p-1",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Languages
        className="mx-1.5 h-4 w-4 shrink-0 text-stone-500"
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={[
          "rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors",
          language === "en"
            ? "bg-white text-emerald-800 shadow-sm"
            : "text-stone-600 hover:text-stone-900",
        ].join(" ")}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("ur")}
        aria-pressed={language === "ur"}
        className={[
          "rounded-lg px-2.5 py-1 font-urdu text-xs font-semibold transition-colors",
          language === "ur"
            ? "bg-white text-emerald-800 shadow-sm"
            : "text-stone-600 hover:text-stone-900",
        ].join(" ")}
      >
        اردو
      </button>
    </div>
  );
}
