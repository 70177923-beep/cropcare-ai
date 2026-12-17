import type { TranslationDictionary } from "../i18n/types";

export function mapAuthErrorMessage(
  error: unknown,
  t: TranslationDictionary
): string {
  const raw =
    error && typeof error === "object" && "message" in error
      ? String((error as { message: unknown }).message)
      : "";

  const normalized = raw.toLowerCase();

  if (normalized.includes("invalid login credentials")) {
    return t.auth.errors.invalidCredentials;
  }
  if (normalized.includes("email not confirmed")) {
    return t.auth.errors.emailNotConfirmed;
  }
  if (
    normalized.includes("user already registered") ||
    normalized.includes("already been registered")
  ) {
    return t.auth.errors.userAlreadyRegistered;
  }
  if (
    normalized.includes("password should be at least") ||
    normalized.includes("weak password")
  ) {
    return t.auth.errors.weakPassword;
  }
  if (
    normalized.includes("rate limit") ||
    normalized.includes("too many requests")
  ) {
    return t.auth.errors.rateLimited;
  }
  if (
    normalized.includes("failed to fetch") ||
    normalized.includes("networkerror") ||
    normalized.includes("network request failed")
  ) {
    return t.auth.errors.networkError;
  }

  return raw || t.auth.errors.generic;
}
