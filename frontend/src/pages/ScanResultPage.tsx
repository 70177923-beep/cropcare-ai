import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  History,
  ImageOff,
  Loader2,
  ShieldCheck,
  Sprout,
  Trash2,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { ApiError, deleteScanById, fetchScanById } from "../lib/scansApi";
import type { ScanRecord } from "../types/scan";
import { SeverityBadge } from "../components/scan/SeverityBadge";
import { Alert } from "../components/ui/Alert";
import { Button } from "../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";

export function ScanResultPage() {
  const { scanId } = useParams<{ scanId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { session } = useAuth();
  const { t, language } = useLanguage();

  const initialScan =
    (location.state as { scan?: ScanRecord } | null)?.scan ?? null;

  const [scan, setScan] = useState<ScanRecord | null>(
    initialScan && initialScan.id === scanId ? initialScan : null
  );
  const [isLoading, setIsLoading] = useState<boolean>(!scan);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (scan || !scanId || !session?.access_token) {
      if (!session?.access_token) {
        setIsLoading(false);
      }
      return;
    }

    let active = true;
    setIsLoading(true);
    fetchScanById(scanId, session.access_token)
      .then((fetched) => {
        if (!active) return;
        setScan(fetched);
        setErrorMessage(null);
      })
      .catch((err) => {
        if (!active) return;
        setErrorMessage(
          err instanceof ApiError ? err.message : t.scans.scanNotFound
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [scan, scanId, session?.access_token, t.scans.scanNotFound]);

  const handleDelete = async () => {
    if (!scan || !session?.access_token) return;
    if (!window.confirm(t.scans.deleteConfirm)) return;

    setIsDeleting(true);
    try {
      await deleteScanById(scan.id, session.access_token);
      navigate("/scans", { replace: true });
    } catch (err) {
      setErrorMessage(
        err instanceof ApiError ? err.message : t.auth.errors.networkError
      );
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4">
        <Loader2
          className="h-8 w-8 animate-spin text-emerald-700"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-stone-600">{t.common.loading}</p>
      </div>
    );
  }

  if (errorMessage || !scan) {
    return (
      <div className="mx-auto max-w-2xl space-y-5 px-4 py-12">
        <Alert variant="error">{errorMessage ?? t.scans.scanNotFound}</Alert>
        <div className="flex flex-wrap gap-3">
          <Link to="/scans">
            <Button variant="outline">{t.scans.viewHistory}</Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="primary">{t.scans.backToDashboard}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const { diagnosis } = scan;
  const confidencePercent = Math.round(
    (diagnosis.confidence ?? scan.confidence ?? 0) * 100
  );
  const formattedDate = new Intl.DateTimeFormat(
    language === "ur" ? "ur-PK" : "en-PK",
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(new Date(scan.created_at));

  const showUncertainty =
    !diagnosis.is_plant_image || !diagnosis.identification_reliable;

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link to="/dashboard">
            <Button variant="outline" size="sm">
              <span className="inline-flex items-center gap-1.5">
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t.scans.backToDashboard}</span>
              </span>
            </Button>
          </Link>
          <Link to="/scans">
            <Button variant="ghost" size="sm">
              <span className="inline-flex items-center gap-1.5">
                <History className="h-4 w-4" aria-hidden="true" />
                <span>{t.scans.viewHistory}</span>
              </span>
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link to="/detect">
            <Button variant="secondary" size="sm">
              <span className="inline-flex items-center gap-1.5">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>{t.scans.scanAnother}</span>
              </span>
            </Button>
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={handleDelete}
            isLoading={isDeleting}
          >
            <span className="inline-flex items-center gap-1.5 text-red-700">
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{isDeleting ? t.scans.deletingScan : t.scans.deleteScan}</span>
            </span>
          </Button>
        </div>
      </div>

      <h1 className="text-start text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
        {t.scans.resultTitle}
      </h1>

      {/* Preliminary Screening Notice */}
      <Alert variant="warning" title={t.detect.preliminaryBannerTitle}>
        {diagnosis.preliminary_notice}
      </Alert>

      {/* Uncertainty Warning if non-plant or unclear */}
      {showUncertainty && (
        <Alert variant="info" title={t.scans.uncertaintyTitle}>
          {diagnosis.uncertainty_reason || diagnosis.possible_disease}
        </Alert>
      )}

      {/* Main summary: Image + Core Diagnosis */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardContent className="p-4">
            {scan.image_url ? (
              <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100">
                <img
                  src={scan.image_url}
                  alt={diagnosis.crop}
                  className="max-h-80 w-full object-contain"
                />
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-xl bg-stone-100 text-stone-500">
                <ImageOff className="h-8 w-8" aria-hidden="true" />
                <span className="text-xs">{t.scans.imageUnavailable}</span>
              </div>
            )}

            <div className="mt-4 space-y-2 text-start text-xs text-stone-600">
              <p>
                <span className="font-semibold text-stone-800">
                  {t.scans.uploadedAtLabel}:
                </span>{" "}
                {formattedDate}
              </p>
              {scan.farmer_notes && (
                <p>
                  <span className="font-semibold text-stone-800">
                    {t.scans.notesLabel}:
                  </span>{" "}
                  {scan.farmer_notes}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardContent className="space-y-5 p-6 text-start">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  {t.scans.cropLabel}
                </p>
                <h2 className="mt-1 flex items-center gap-2 text-xl font-bold text-stone-900 sm:text-2xl">
                  <Sprout className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  <span>{diagnosis.crop}</span>
                </h2>
              </div>
              <SeverityBadge severity={diagnosis.severity} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-stone-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {t.scans.possibleDiseaseLabel}
                </p>
                <p className="mt-1.5 text-base font-bold text-stone-900">
                  {diagnosis.possible_disease}
                </p>
              </div>

              <div className="rounded-xl bg-stone-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                  {t.scans.confidenceLabel}
                </p>
                <p className="mt-1.5 text-base font-bold text-emerald-800">
                  ~{confidencePercent}%{" "}
                  <span className="text-xs font-normal text-stone-600">
                    {t.scans.confidenceSuffix}
                  </span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-stone-900">
                {t.scans.symptomsHeading}
              </h3>
              {diagnosis.symptoms.length > 0 ? (
                <ul className="mt-2 space-y-2 text-sm text-stone-700">
                  {diagnosis.symptoms.map((symptom) => (
                    <li key={symptom} className="flex items-start gap-2">
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{symptom}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-sm text-stone-500">
                  {t.scans.noItemsListed}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Prevention & Recommended Next Steps */}
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader className="py-4 text-start">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <CardTitle className="text-base">
                {t.scans.preventionHeading}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="py-4 text-start">
            {diagnosis.prevention.length > 0 ? (
              <ul className="space-y-2.5 text-sm text-stone-700">
                {diagnosis.prevention.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-stone-500">{t.scans.noItemsListed}</p>
            )}
          </CardContent>
        </Card>

        <Card className="border-amber-200/80">
          <CardHeader className="py-4 text-start">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-amber-700" aria-hidden="true" />
              <CardTitle className="text-base">
                {t.scans.nextStepsHeading}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="py-4 text-start">
            {diagnosis.recommended_next_steps.length > 0 ? (
              <ul className="space-y-2.5 text-sm text-stone-700">
                {diagnosis.recommended_next_steps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-stone-500">{t.scans.noItemsListed}</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
