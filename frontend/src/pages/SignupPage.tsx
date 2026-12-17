import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import type { Language } from "../i18n/types";
import { mapAuthErrorMessage } from "../lib/authErrors";
import { SupabaseConfigNotice } from "../components/auth/SupabaseConfigNotice";
import { Alert } from "../components/ui/Alert";
import { Button } from "../components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";

interface SignupErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignupPage() {
  const { t, language } = useLanguage();
  const { signUp, isSupabaseConfigured } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [province, setProvince] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<Language>(language);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [fieldErrors, setFieldErrors] = useState<SignupErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const provinceOptions = [
    { value: "punjab", label: t.provinces.punjab },
    { value: "sindh", label: t.provinces.sindh },
    { value: "kpk", label: t.provinces.kpk },
    { value: "balochistan", label: t.provinces.balochistan },
    { value: "gilgit_baltistan", label: t.provinces.gilgitBaltistan },
    { value: "azad_kashmir", label: t.provinces.azadKashmir },
    { value: "islamabad", label: t.provinces.islamabad },
  ];

  const languageOptions = [
    { value: "en", label: t.common.english },
    { value: "ur", label: t.common.urdu },
  ];

  const validate = (): boolean => {
    const errors: SignupErrors = {};

    if (!fullName.trim()) {
      errors.fullName = t.auth.validation.fullNameRequired;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      errors.email = t.auth.validation.emailRequired;
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = t.auth.validation.emailInvalid;
    }

    if (!password) {
      errors.password = t.auth.validation.passwordRequired;
    } else if (password.length < 8) {
      errors.password = t.auth.validation.passwordTooShort;
    }

    if (confirmPassword !== password) {
      errors.confirmPassword = t.auth.validation.confirmPasswordMismatch;
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setSuccessMessage(null);

    if (!validate()) {
      return;
    }

    if (!isSupabaseConfigured) {
      setFormError(t.auth.errors.supabaseNotConfigured);
      return;
    }

    setIsSubmitting(true);
    const result = await signUp({
      email,
      password,
      fullName,
      preferredLanguage,
      province,
    });
    setIsSubmitting(false);

    if (result.error) {
      setFormError(mapAuthErrorMessage(result.error, t));
      return;
    }

    if (result.requiresEmailConfirmation) {
      setSuccessMessage(t.auth.signupSuccessConfirmEmail);
      return;
    }

    navigate("/dashboard", { replace: true });
  };

  return (
    <section className="mx-auto flex max-w-lg flex-col gap-5 px-4 py-10 sm:py-14">
      <SupabaseConfigNotice />

      <Card>
        <CardHeader className="text-start">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <UserPlus className="h-5 w-5" aria-hidden="true" />
          </div>
          <CardTitle>{t.auth.signupTitle}</CardTitle>
          <CardDescription>{t.auth.signupSubtitle}</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {formError && <Alert variant="error">{formError}</Alert>}
            {successMessage && <Alert variant="success">{successMessage}</Alert>}

            <Input
              label={t.common.fullName}
              type="text"
              name="fullName"
              autoComplete="name"
              placeholder={t.auth.fullNamePlaceholder}
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (fieldErrors.fullName) {
                  setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                }
              }}
              error={fieldErrors.fullName}
              required
            />

            <Input
              label={t.common.email}
              type="email"
              name="email"
              autoComplete="email"
              dir="ltr"
              placeholder={t.auth.emailPlaceholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              error={fieldErrors.email}
              required
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                label={`${t.common.province} (${t.common.optional})`}
                name="province"
                placeholder={t.provinces.selectPlaceholder}
                options={provinceOptions}
                value={province}
                onChange={(e) => setProvince(e.target.value)}
              />

              <Select
                label={t.common.preferredLanguage}
                name="preferredLanguage"
                options={languageOptions}
                value={preferredLanguage}
                onChange={(e) =>
                  setPreferredLanguage(e.target.value === "ur" ? "ur" : "en")
                }
              />
            </div>

            <Input
              label={t.common.password}
              type="password"
              name="password"
              autoComplete="new-password"
              dir="ltr"
              placeholder={t.auth.passwordPlaceholder}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              error={fieldErrors.password}
              required
            />

            <Input
              label={t.common.confirmPassword}
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              dir="ltr"
              placeholder={t.auth.confirmPasswordPlaceholder}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (fieldErrors.confirmPassword) {
                  setFieldErrors((prev) => ({
                    ...prev,
                    confirmPassword: undefined,
                  }));
                }
              }}
              error={fieldErrors.confirmPassword}
              required
            />

            <Button
              type="submit"
              fullWidth
              size="lg"
              isLoading={isSubmitting}
            >
              {isSubmitting ? t.auth.signingUp : t.auth.signupButton}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-stone-600">
            {t.auth.hasAccountPrompt}{" "}
            <Link
              to="/login"
              className="font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              {t.auth.goToLogin}
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
