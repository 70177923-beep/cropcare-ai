import { Sprout } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2 text-start">
          <Sprout className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          <span>{t.footer.description}</span>
        </div>
        <p className="text-xs text-stone-500">{t.footer.copyright}</p>
      </div>
    </footer>
  );
}
