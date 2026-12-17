import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  ImagePlus,
  ShieldAlert,
  Trash2,
  Upload,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import {
  compressImageIfNeeded,
  formatBytes,
  isSupportedImageType,
  MAX_UPLOAD_BYTES,
  type PreparedImageResult,
} from "../lib/imageCompression";
import { analyzeCropScan, ApiError } from "../lib/scansApi";
import { Alert } from "../components/ui/Alert";
import { Button } from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { Select } from "../components/ui/Select";

export function DetectDiseasePage() {
  const { t, language } = useLanguage();
  const { session } = useAuth();
  const navigate = useNavigate();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const [preparedImage, setPreparedImage] = useState<PreparedImageResult | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [cropHint, setCropHint] = useState("");
  const [farmerNotes, setFarmerNotes] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isPreparingImage, setIsPreparingImage] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const cropHintOptions = [
    { value: "wheat", label: t.detect.cropOptions.wheat },
    { value: "rice", label: t.detect.cropOptions.rice },
    { value: "cotton", label: t.detect.cropOptions.cotton },
    { value: "tomato", label: t.detect.cropOptions.tomato },
    { value: "other", label: t.detect.cropOptions.other },
  ];

  const clearSelectedImage = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreparedImage(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  };

  const handleSelectedFile = async (file: File | undefined) => {
    setErrorMessage(null);
    if (!file) return;

    if (!isSupportedImageType(file.type)) {
      setErrorMessage(t.detect.errors.invalidType);
      return;
    }

    setIsPreparingImage(true);
    const prepared = await compressImageIfNeeded(file);
    setIsPreparingImage(false);

    if (prepared.finalBytes > MAX_UPLOAD_BYTES) {
      setErrorMessage(t.detect.errors.tooLarge);
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setPreparedImage(prepared);
    setPreviewUrl(URL.createObjectURL(prepared.file));
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    void handleSelectedFile(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    void handleSelectedFile(file);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!preparedImage) {
      setErrorMessage(t.detect.errors.noImage);
      return;
    }

    if (!session?.access_token) {
      setErrorMessage(t.detect.errors.sessionExpired);
      return;
    }

    setIsAnalyzing(true);
    try {
      const scan = await analyzeCropScan({
        image: preparedImage.file,
        language,
        cropHint,
        farmerNotes,
        accessToken: session.access_token,
      });

      navigate(`/scans/${scan.id}`, { state: { scan } });
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage(t.auth.errors.networkError);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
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
            {t.scans.viewHistory}
          </Button>
        </Link>
      </div>

      <section className="space-y-2 text-start">
        <h1 className="text-2xl font-extrabold tracking-tight text-stone-900 sm:text-3xl">
          {t.detect.title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
          {t.detect.subtitle}
        </p>
      </section>

      <Alert variant="warning" title={t.detect.preliminaryBannerTitle}>
        {t.detect.preliminaryBannerBody}
      </Alert>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Card>
            <CardHeader className="text-start">
              <CardTitle>{t.detect.uploadTitle}</CardTitle>
              <CardDescription>{t.detect.dropzoneHint}</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMessage && <Alert variant="error">{errorMessage}</Alert>}

                {/* Hidden inputs for file picker & mobile rear camera */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  capture="environment"
                  onChange={handleFileInputChange}
                  className="hidden"
                />

                {!previewUrl || !preparedImage ? (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={[
                      "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition-colors sm:p-8",
                      isDragging
                        ? "border-emerald-600 bg-emerald-50/70"
                        : "border-stone-300 bg-stone-50/70 hover:border-emerald-400",
                    ].join(" ")}
                  >
                    <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                      <ImagePlus className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold text-stone-800">
                      {t.detect.dropzonePrompt}
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      {t.detect.dropzoneHint}
                    </p>

                    <div className="mt-5 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        isLoading={isPreparingImage}
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <span className="inline-flex items-center gap-2">
                          <Upload className="h-4 w-4" aria-hidden="true" />
                          <span>{t.detect.chooseFileButton}</span>
                        </span>
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        isLoading={isPreparingImage}
                        onClick={() => cameraInputRef.current?.click()}
                      >
                        <span className="inline-flex items-center gap-2">
                          <Camera className="h-4 w-4" aria-hidden="true" />
                          <span>{t.detect.takePhotoButton}</span>
                        </span>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 rounded-2xl border border-stone-200 bg-stone-50 p-4">
                    <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
                      <img
                        src={previewUrl}
                        alt={preparedImage.file.name}
                        className="mx-auto max-h-80 w-full object-contain"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 text-start text-xs text-stone-600">
                      <div className="space-y-0.5">
                        <p className="font-semibold text-stone-900" dir="ltr">
                          {preparedImage.file.name}
                        </p>
                        <p>
                          {t.detect.fileSizeLabel}:{" "}
                          <span className="font-medium text-stone-800" dir="ltr">
                            {formatBytes(preparedImage.finalBytes)}
                          </span>
                          {preparedImage.wasCompressed && (
                            <span className="ms-2 text-emerald-700">
                              ({t.detect.compressedLabel}{" "}
                              <span dir="ltr">
                                {formatBytes(preparedImage.originalBytes)}
                              </span>
                              )
                            </span>
                          )}
                        </p>
                      </div>

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={clearSelectedImage}
                        disabled={isAnalyzing}
                      >
                        <span className="inline-flex items-center gap-1.5 text-red-700">
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                          <span>{t.detect.removeImageButton}</span>
                        </span>
                      </Button>
                    </div>
                  </div>
                )}

                <Select
                  label={`${t.detect.cropHintLabel} (${t.common.optional})`}
                  name="cropHint"
                  placeholder={t.detect.cropHintPlaceholder}
                  options={cropHintOptions}
                  value={cropHint}
                  onChange={(e) => setCropHint(e.target.value)}
                />

                <div className="space-y-1.5 text-start">
                  <label
                    htmlFor="farmer-notes"
                    className="block text-sm font-semibold text-stone-800"
                  >
                    {t.detect.notesLabel} ({t.common.optional})
                  </label>
                  <textarea
                    id="farmer-notes"
                    rows={3}
                    maxLength={500}
                    placeholder={t.detect.notesPlaceholder}
                    value={farmerNotes}
                    onChange={(e) => setFarmerNotes(e.target.value)}
                    className="block w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-sm transition-colors placeholder:text-stone-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <Button
                  type="submit"
                  fullWidth
                  size="lg"
                  isLoading={isAnalyzing}
                  disabled={!preparedImage || isPreparingImage}
                >
                  {isAnalyzing
                    ? t.detect.analyzingButton
                    : t.detect.analyzeButton}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Photography & Screening Tips */}
        <div className="space-y-4 lg:col-span-4">
          <Card>
            <CardHeader className="py-4 text-start">
              <div className="flex items-center gap-2">
                <ShieldAlert
                  className="h-5 w-5 text-emerald-700"
                  aria-hidden="true"
                />
                <CardTitle className="text-base">{t.detect.tipsTitle}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="py-4 text-start">
              <ul className="space-y-3 text-sm text-stone-700">
                {t.detect.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
