import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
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

interface LoginErrors {
  email?: string;
  password?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const { t } = useLanguage();
  const { signIn, isSupabaseConfigured } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<LoginErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? "/dashboard";

  const validate = (): boolean => {
    const errors: LoginErrors = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      errors.email = t.auth.validation.emailRequired;
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = t.auth.validation.emailInvalid;
    }

    if (!password) {
      errors.password = t.auth.validation.passwordRequired;
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    if (!validate()) {
      return;
    }

    if (!isSupabaseConfigured) {
      setFormError(t.auth.errors.supabaseNotConfigured);
      return;
    }

    setIsSubmitting(true);
    const { error } = await signIn({ email, password });
    setIsSubmitting(false);

    if (error) {
      setFormError(mapAuthErrorMessage(error, t));
      return;
    }

    navigate(redirectTo, { replace: true });
  };

  return (
    <section className="mx-auto flex max-w-md flex-col gap-5 px-4 py-10 sm:py-16">
      <SupabaseConfigNotice />

      <Card>
        <CardHeader className="text-start">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <LogIn className="h-5 w-5" aria-hidden="true" />
          </div>
          <CardTitle>{t.auth.loginTitle}</CardTitle>
          <CardDescription>{t.auth.loginSubtitle}</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {formError && <Alert variant="error">{formError}</Alert>}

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

            <Input
              label={t.common.password}
              type="password"
              name="password"
              autoComplete="current-password"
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

            <Button
              type="submit"
              fullWidth
              size="lg"
              isLoading={isSubmitting}
            >
              {isSubmitting ? t.auth.loggingIn : t.auth.loginButton}
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-stone-600">
            {t.auth.noAccountPrompt}{" "}
            <Link
              to="/signup"
              className="font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              {t.auth.goToSignup}
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
