import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  History,
  ImageOff,
  Loader2,
  Search,
  Trash2,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { ApiError, deleteScanById, fetchScanHistory } from "../lib/scansApi";
import type { ScanRecord, SeverityLevel } from "../types/scan";
import { SeverityBadge } from "../components/scan/SeverityBadge";
import { Alert } from "../components/ui/Alert";
import { Button } from "../components/ui/Button";
import { Card, CardContent } from "../components/ui/Card";
import { Select } from "../components/ui/Select";

export function ScanHistoryPage() {
  const { session } = useAuth();
  const { t, language } = useLanguage();

  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!session?.access_token) {
      setIsLoading(false);
      return;
    }

    let active = true;
    setIsLoading(true);
    fetchScanHistory(session.access_token)
      .then((res) => {
        if (!active) return;
        setScans(res.scans);
        setErrorMessage(null);
      })
      .catch((err) => {
        if (!active) return;
        setErrorMessage(
          err instanceof ApiError ? err.message : t.auth.errors.networkError
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session?.access_token, t.auth.errors.networkError]);

  const severityOptions = [
    { value: "healthy", label: t.scans.severities.healthy },
    { value: "mild", label: t.scans.severities.mild },
    { value: "moderate", label: t.scans.severities.moderate },
    { value: "severe", label: t.scans.severities.severe },
    { value: "unknown", label: t.scans.severities.unknown },
  ];

  const filteredScans = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return scans.filter((item) => {
      if (severityFilter && item.severity !== (severityFilter as SeverityLevel)) {
        return false;
      }
      if (!query) return true;

      const cropText = (item.diagnosis?.crop ?? item.crop_name ?? "").toLowerCase();
      const diseaseText = (
        item.diagnosis?.possible_disease ??
        item.disease_name ??
        ""
      ).toLowerCase();
      return cropText.includes(query) || diseaseText.includes(query);
    });
  }, [scans, searchQuery, severityFilter]);

  const handleDelete = async (scanId: string) => {
    if (!session?.access_token) return;
    if (!window.confirm(t.scans.deleteConfirm)) return;

    setDeletingId(scanId);
    try {
      await deleteScanById(scanId, session.access_token);
      setScans((prev) => prev.filter((item) => item.id !== scanId));
    } catch (err) {
      setErrorMessage(
        err instanceof ApiError ? err.message : t.auth.errors.networkError
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/dashboard">
          <Button variant="outline" size="sm">
            <span className="inline-flex items-center gap-1.5">
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              <span>{t.scans.backToDashboard}</span>
            </span>
          </Button>
        </Link>

        <Link to="/detect">
          <Button variant="primary" size="sm">
            <span className="inline-flex items-center gap-1.5">
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span>{t.scans.newScanButton}</span>
            </span>
          </Button>
        </Link>
      </div>

      <section className="space-y-2 text-start">
        <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
          {t.scans.historyTitle}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
          {t.scans.historySubtitle}
        </p>
      </section>

      {errorMessage && <Alert variant="error">{errorMessage}</Alert>}

      {/* Search & Filter bar */}
      <div className="grid gap-4 rounded-2xl border border-stone-200 bg-white p-4 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-8">
          <label htmlFor="scan-search" className="sr-only">
            {t.scans.searchPlaceholder}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute inset-y-0 start-3.5 my-auto h-4 w-4 text-stone-400"
              aria-hidden="true"
            />
            <input
              id="scan-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.scans.searchPlaceholder}
              className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pe-3.5 ps-10 text-sm text-stone-900 shadow-sm placeholder:text-stone-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
          </div>
        </div>

        <div className="sm:col-span-4">
          <Select
            label={t.scans.severityLabel}
            name="severityFilter"
            placeholder={t.scans.filterAllSeverities}
            options={severityOptions}
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex min-h-[30vh] flex-col items-center justify-center gap-3">
          <Loader2
            className="h-8 w-8 animate-spin text-emerald-700"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-stone-600">{t.common.loading}</p>
        </div>
      ) : scans.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <History className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-bold text-stone-900">
              {t.scans.emptyTitle}
            </h2>
            <p className="max-w-md text-sm text-stone-600">{t.scans.emptyBody}</p>
            <Link to="/detect" className="mt-2">
              <Button variant="primary">
                <span className="inline-flex items-center gap-2">
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>{t.scans.newScanButton}</span>
                </span>
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : filteredScans.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-stone-600">
            {t.scans.noMatchesBody}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredScans.map((scan) => {
            const confidencePct = Math.round(
              (scan.diagnosis?.confidence ?? scan.confidence ?? 0) * 100
            );
            const dateLabel = new Intl.DateTimeFormat(
              language === "ur" ? "ur-PK" : "en-PK",
              { dateStyle: "medium" }
            ).format(new Date(scan.created_at));

            return (
              <Card key={scan.id} className="flex flex-col overflow-hidden">
                <div className="h-44 w-full bg-stone-100">
                  {scan.image_url ? (
                    <img
                      src={scan.image_url}
                      alt={scan.diagnosis?.crop ?? scan.crop_name ?? "Crop scan"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-1.5 text-stone-400">
                      <ImageOff className="h-6 w-6" aria-hidden="true" />
                      <span className="text-xs">{t.scans.imageUnavailable}</span>
                    </div>
                  )}
                </div>

                <CardContent className="flex flex-1 flex-col justify-between gap-4 p-5 text-start">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-stone-500">
                        {dateLabel}
                      </span>
                      <SeverityBadge severity={scan.severity} />
                    </div>
                    <h2 className="text-base font-bold text-stone-900">
                      {scan.diagnosis?.crop ?? scan.crop_name}
                    </h2>
                    <p className="text-sm font-medium text-stone-700">
                      {scan.diagnosis?.possible_disease ?? scan.disease_name}
                    </p>
                    <p className="text-xs text-stone-500">
                      {t.scans.confidenceLabel}: ~{confidencePct}%
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <Link
                      to={`/scans/${scan.id}`}
                      state={{ scan }}
                      className="flex-1"
                    >
                      <Button variant="secondary" size="sm" fullWidth>
                        <span className="inline-flex items-center gap-1.5">
                          <span>{t.scans.viewResultButton}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </span>
                      </Button>
                    </Link>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(scan.id)}
                      isLoading={deletingId === scan.id}
                      aria-label={t.scans.deleteScan}
                    >
                      <Trash2 className="h-4 w-4 text-red-700" aria-hidden="true" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
