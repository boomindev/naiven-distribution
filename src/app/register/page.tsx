"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase/client";
import {
  isValidEmail,
  mapAuthError,
  validatePassword,
} from "@/lib/auth/validation";
import { AuthStatusBanner } from "@/components/auth/AuthStatusBanner";

export default function RegisterPage() {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { user, configured, refreshUser } = useAuth();

  const [fullName, setFullName] = useState("");
  const [artistName, setArtistName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      router.replace("/dashboard");
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const trimmedName = fullName.trim();
    const trimmedArtist = artistName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError(t.auth.nameRequired);
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setError(t.auth.invalidEmail);
      return;
    }

    const passwordCheck = validatePassword(password);
    if (!passwordCheck.valid) {
      setError(
        passwordCheck.reason === "too_long"
          ? t.auth.passwordTooLong
          : t.auth.passwordTooShort
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(t.auth.passwordsMismatch);
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setError(t.auth.notConfiguredText);
      return;
    }

    setSubmitting(true);
    try {
      const origin = window.location.origin;
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
          data: {
            full_name: trimmedName,
            artist_name: trimmedArtist || undefined,
          },
        },
      });

      if (signUpError) {
        setError(mapAuthError(signUpError.message, lang));
        return;
      }

      // Supabase returns empty identities when email confirmation is on and email already exists
      if (data.user && data.user.identities && data.user.identities.length === 0) {
        setError(mapAuthError("user already registered", lang));
        return;
      }

      if (data.session) {
        await refreshUser();
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      setSuccessMessage(t.auth.registerSuccessConfirm);
      setPassword("");
      setConfirmPassword("");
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
          {t.auth.registerTitle}
        </h1>
        <p className="text-neutral-400 text-sm sm:text-base mb-8">
          {t.auth.registerSubtitle}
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
          {successMessage && (
            <AuthStatusBanner variant="success" message={successMessage} />
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="reg-name"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.auth.nameLabel}
              </label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.auth.namePlaceholder}
                disabled={submitting || !configured}
                className="w-full rounded-md bg-[#111111] border border-[#262626] focus:border-accent focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-colors disabled:opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="reg-artist"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.auth.artistNameLabel}
              </label>
              <input
                id="reg-artist"
                type="text"
                value={artistName}
                onChange={(e) => setArtistName(e.target.value)}
                placeholder={t.auth.artistNamePlaceholder}
                disabled={submitting || !configured}
                className="w-full rounded-md bg-[#111111] border border-[#262626] focus:border-accent focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-colors disabled:opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.auth.emailLabel}
              </label>
              <input
                id="reg-email"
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
                htmlFor="reg-password"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.auth.passwordLabel}
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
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

            <div>
              <label
                htmlFor="reg-confirm-password"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.auth.confirmPasswordLabel}
              </label>
              <input
                id="reg-confirm-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={t.auth.passwordPlaceholder}
                disabled={submitting || !configured}
                className="w-full rounded-md bg-[#111111] border border-[#262626] focus:border-accent focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-colors disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || !configured}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-accent hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed text-black font-semibold text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-all duration-200 shadow-md shadow-accent/20 active:scale-[0.99]"
            >
              {submitting ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>{t.auth.registering}</span>
                </>
              ) : (
                <>
                  <span>{t.auth.registerButton}</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-[#1a1a1a] text-center text-xs text-neutral-400">
            <span>{t.auth.hasAccount} </span>
            <Link
              href="/login"
              className="text-accent hover:text-accent-hover font-medium transition-colors"
            >
              {t.auth.goToLogin}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
