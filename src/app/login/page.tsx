"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase/client";
import {
  isValidEmail,
  mapAuthError,
  sanitizeRedirectPath,
} from "@/lib/auth/validation";
import { AuthStatusBanner } from "@/components/auth/AuthStatusBanner";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang, t } = useLanguage();
  const { user, configured, refreshUser } = useAuth();

  const nextPath = sanitizeRedirectPath(searchParams.get("next"));
  const urlError = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(
    urlError === "auth_callback_failed" || urlError === "missing_code"
      ? t.auth.callbackFailed
      : null
  );

  useEffect(() => {
    if (user) {
      router.replace(nextPath);
    }
  }, [user, nextPath, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!isValidEmail(trimmedEmail)) {
      setError(t.auth.invalidEmail);
      return;
    }

    if (!password) {
      setError(t.auth.passwordTooShort);
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError(t.auth.notConfiguredText);
      return;
    }

    setSubmitting(true);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (signInError) {
        setError(mapAuthError(signInError.message, lang));
        return;
      }

      await refreshUser();
      router.replace(nextPath);
      router.refresh();
    } catch {
      setError(mapAuthError("unexpected", lang));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 flex flex-col items-center justify-center">
      <div className="w-full max-w-md">
        <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white uppercase mb-3">
          {t.auth.loginTitle}
        </h1>
        <p className="text-neutral-400 text-sm sm:text-base mb-8">
          {t.auth.loginSubtitle}
        </p>

        <div className="rounded-lg bg-[#0c0c0c] border border-[#1f1f1f] p-6 sm:p-8 shadow-2xl shadow-black/60 space-y-5">
          {!configured && (
            <AuthStatusBanner
              variant="warning"
              title={t.auth.notConfiguredTitle}
              message={t.auth.notConfiguredText}
            />
          )}

          {error && <AuthStatusBanner variant="error" message={error} />}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="login-email"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.auth.emailLabel}
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.auth.emailPlaceholder}
                disabled={submitting || !configured}
                className="w-full rounded-md bg-[#111111] border border-[#262626] focus:border-accent focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-colors disabled:opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.auth.passwordLabel}
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.auth.passwordPlaceholder}
                  disabled={submitting || !configured}
                  className="w-full rounded-md bg-[#111111] border border-[#262626] focus:border-accent focus:outline-none pl-3.5 pr-10 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-colors disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-neutral-500 hover:text-neutral-300 transition-colors"
                  aria-label={
                    showPassword ? t.auth.hidePassword : t.auth.showPassword
                  }
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || !configured}
              className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-black font-semibold text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-all duration-200 shadow-md shadow-accent/20 active:scale-[0.99]"
            >
              {submitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>{t.auth.loggingIn}</span>
                </>
              ) : (
                <>
                  <span>{t.auth.loginButton}</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-[#1a1a1a] text-center text-xs text-neutral-400">
            <span>{t.auth.noAccount} </span>
            <Link
              href="/register"
              className="text-accent hover:text-accent-hover font-medium transition-colors"
            >
              {t.auth.goToRegister}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-20 flex justify-center">
          <div className="w-full max-w-md h-80 rounded-lg bg-[#0c0c0c] border border-[#1f1f1f] animate-pulse" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
