import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AuthError, Session, User } from "@supabase/supabase-js";
import { env } from "../config/env";
import { supabase } from "../lib/supabase";
import type { Language } from "../i18n/types";

export interface FarmerProfile {
  fullName: string | null;
  preferredLanguage: Language;
  province: string | null;
}

export interface SignUpInput {
  email: string;
  password: string;
  fullName: string;
  preferredLanguage: Language;
  province?: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface AuthActionResult {
  error: AuthError | Error | null;
  requiresEmailConfirmation?: boolean;
}

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  profile: FarmerProfile | null;
  isLoading: boolean;
  isSupabaseConfigured: boolean;
  signUp: (input: SignUpInput) => Promise<AuthActionResult>;
  signIn: (input: SignInInput) => Promise<AuthActionResult>;
  signOut: () => Promise<{ error: AuthError | Error | null }>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function profileFromUserMetadata(user: User): FarmerProfile {
  const meta = user.user_metadata ?? {};
  const rawName = typeof meta.full_name === "string" ? meta.full_name.trim() : "";
  const rawProvince =
    typeof meta.province === "string" ? meta.province.trim() : "";
  const rawLang = meta.preferred_language === "ur" ? "ur" : "en";

  return {
    fullName: rawName || null,
    preferredLanguage: rawLang,
    province: rawProvince || null,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<FarmerProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(env.isSupabaseConfigured);

  const loadProfile = useCallback(async (authUser: User) => {
    const fallbackProfile = profileFromUserMetadata(authUser);
    setProfile(fallbackProfile);

    if (!supabase) {
      return;
    }

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, preferred_language, province")
        .eq("id", authUser.id)
        .maybeSingle();

      if (!error && data) {
        setProfile({
          fullName:
            typeof data.full_name === "string" && data.full_name.trim()
              ? data.full_name.trim()
              : fallbackProfile.fullName,
          preferredLanguage:
            data.preferred_language === "ur" ? "ur" : fallbackProfile.preferredLanguage,
          province:
            typeof data.province === "string" && data.province.trim()
              ? data.province.trim()
              : fallbackProfile.province,
        });
      }
    } catch {
      // Keep user_metadata fallback if profiles migration is not yet applied
    }
  }, []);

  useEffect(() => {
    if (!supabase || !env.isSupabaseConfigured) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!isMounted) return;
        if (error) {
          setSession(null);
          setUser(null);
          setProfile(null);
          setIsLoading(false);
          return;
        }
        const currentSession = data.session ?? null;
        setSession(currentSession);
        setUser(currentSession?.user ?? null);
        if (currentSession?.user) {
          void loadProfile(currentSession.user);
        } else {
          setProfile(null);
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setIsLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!isMounted) return;
      setSession(nextSession ?? null);
      setUser(nextSession?.user ?? null);
      if (nextSession?.user) {
        void loadProfile(nextSession.user);
      } else {
        setProfile(null);
      }
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [loadProfile]);

  const signUp = useCallback(
    async ({
      email,
      password,
      fullName,
      preferredLanguage,
      province,
    }: SignUpInput): Promise<AuthActionResult> => {
      if (!supabase || !env.isSupabaseConfigured) {
        return {
          error: new Error("Supabase is not configured."),
        };
      }

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
          data: {
            full_name: fullName.trim(),
            preferred_language: preferredLanguage,
            province: province?.trim() || null,
          },
        },
      });

      if (error) {
        return { error };
      }

      const requiresEmailConfirmation = Boolean(data.user && !data.session);
      return {
        error: null,
        requiresEmailConfirmation,
      };
    },
    []
  );

  const signIn = useCallback(
    async ({ email, password }: SignInInput): Promise<AuthActionResult> => {
      if (!supabase || !env.isSupabaseConfigured) {
        return {
          error: new Error("Supabase is not configured."),
        };
      }

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      return { error };
    },
    []
  );

  const signOut = useCallback(async () => {
    if (!supabase || !env.isSupabaseConfigured) {
      return { error: null };
    }
    const { error } = await supabase.auth.signOut();
    if (!error) {
      setSession(null);
      setUser(null);
      setProfile(null);
    }
    return { error };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user,
      profile,
      isLoading,
      isSupabaseConfigured: env.isSupabaseConfigured,
      signUp,
      signIn,
      signOut,
    }),
    [session, user, profile, isLoading, signUp, signIn, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
