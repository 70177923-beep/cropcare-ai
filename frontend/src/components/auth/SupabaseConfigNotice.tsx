import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { Alert } from "../ui/Alert";

export function SupabaseConfigNotice() {
  const { isSupabaseConfigured } = useAuth();
  const { t } = useLanguage();

  if (isSupabaseConfigured) {
    return null;
  }

  return (
    <Alert variant="warning" title={t.common.configMissingTitle}>
      <p>{t.common.configMissingBody}</p>
      <p className="mt-1.5 font-mono text-xs text-amber-950/90" dir="ltr">
        {t.common.configMissingKeysHint}
      </p>
    </Alert>
  );
}
