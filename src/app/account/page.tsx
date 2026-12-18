"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, LogOut, Save, KeyRound } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase/client";
import { mapAuthError, validatePassword } from "@/lib/auth/validation";
import { AuthStatusBanner } from "@/components/auth/AuthStatusBanner";

export default function AccountPage() {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { user, loading, configured, refreshUser, signOut } = useAuth();

  const [fullName, setFullName] = useState("");
  const [artistName, setArtistName] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);

  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName((user.user_metadata?.full_name as string | undefined) ?? "");
      setArtistName(
        (user.user_metadata?.artist_name as string | undefined) ?? ""
      );
    }
  }, [user]);

  const handleProfileSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProfileError(null);
    setProfileSuccess(null);

    const trimmedName = fullName.trim();
    if (!trimmedName) {
      setProfileError(t.auth.nameRequired);
      return;
    }

    const supabase = createClient();
    if (!supabase) return;

    setSavingProfile(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: trimmedName,
          artist_name: artistName.trim() || null,
        },
      });

      if (error) {
        setProfileError(mapAuthError(error.message, lang));
        return;
      }

      await refreshUser();
      setProfileSuccess(t.account.profileUpdated);
    } catch {
      setProfileError(mapAuthError("unexpected", lang));
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(null);

    const passwordCheck = validatePassword(newPassword);
    if (!passwordCheck.valid) {
      setPasswordError(
        passwordCheck.reason === "too_long"
          ? t.auth.passwordTooLong
          : t.auth.passwordTooShort
      );
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPasswordError(t.auth.passwordsMismatch);
      return;
    }

    const supabase = createClient();
    if (!supabase) return;

    setSavingPassword(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) {
        setPasswordError(mapAuthError(error.message, lang));
        return;
      }

      setNewPassword("");
      setConfirmNewPassword("");
      setPasswordSuccess(t.account.passwordUpdated);
    } catch {
      setPasswordError(mapAuthError("unexpected", lang));
    } finally {
      setSavingPassword(false);
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      router.replace("/login");
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  };

  if (!configured) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white uppercase mb-6">
          {t.account.title}
        </h1>
        <AuthStatusBanner
          variant="warning"
          title={t.auth.notConfiguredTitle}
          message={t.auth.notConfiguredText}
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-6">
        <div className="h-10 w-56 rounded bg-neutral-900 animate-pulse" />
        <div className="h-64 w-full rounded-lg bg-[#0c0c0c] border border-[#1f1f1f] animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="rounded-lg bg-[#0c0c0c] border border-[#1f1f1f] p-8 max-w-md space-y-4">
          <h1 className="font-display text-2xl font-bold text-white uppercase">
            {t.account.unauthenticatedTitle}
          </h1>
          <p className="text-sm text-neutral-400">
            {t.account.unauthenticatedText}
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-md bg-accent hover:bg-accent-hover text-black font-semibold text-xs uppercase tracking-[0.18em] px-5 py-3 transition-colors"
          >
            {t.account.goToLogin}
          </Link>
        </div>
      </div>
    );
  }

  const createdAtFormatted = user.created_at
    ? new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }).format(new Date(user.created_at))
    : null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1a1a1a] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-accent mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>{t.account.sessionBadge}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white uppercase">
            {t.account.title}
          </h1>
          <p className="text-neutral-400 text-sm mt-2">{t.account.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-neutral-800 hover:border-red-500/50 bg-[#111111] hover:bg-red-950/30 text-neutral-300 hover:text-red-200 font-mono text-xs uppercase tracking-[0.16em] px-4 py-2.5 transition-colors disabled:opacity-50 self-start sm:self-auto"
        >
          {signingOut ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <LogOut size={14} />
          )}
          <span>{signingOut ? t.account.signingOut : t.account.signOutButton}</span>
        </button>
      </div>

      {/* Overview Meta */}
      <div className="rounded-lg bg-[#0c0c0c] border border-[#1f1f1f] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
        <div>
          <span className="text-neutral-500 uppercase tracking-[0.18em] mr-2">
            {t.account.emailLabel}:
          </span>
          <span className="text-neutral-200">{user.email}</span>
        </div>
        {createdAtFormatted && (
          <div className="text-neutral-500">
            {t.account.memberSince} {createdAtFormatted}
          </div>
        )}
      </div>

      {/* Profile Details Card */}
      <section className="rounded-lg bg-[#0c0c0c] border border-[#1f1f1f] p-6 sm:p-8 shadow-2xl shadow-black/50 space-y-5">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-neutral-300">
          {t.account.profileSectionTitle}
        </h2>

        {profileError && (
          <AuthStatusBanner variant="error" message={profileError} />
        )}
        {profileSuccess && (
          <AuthStatusBanner variant="success" message={profileSuccess} />
        )}

        <form onSubmit={handleProfileSave} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="acc-name"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.auth.nameLabel}
              </label>
              <input
                id="acc-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.auth.namePlaceholder}
                disabled={savingProfile}
                className="w-full rounded-md bg-[#111111] border border-[#262626] focus:border-accent focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-colors disabled:opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="acc-artist"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.auth.artistNameLabel}
              </label>
              <input
                id="acc-artist"
                type="text"
                value={artistName}
                onChange={(e) => setArtistName(e.target.value)}
                placeholder={t.auth.artistNamePlaceholder}
                disabled={savingProfile}
                className="w-full rounded-md bg-[#111111] border border-[#262626] focus:border-accent focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-colors disabled:opacity-50"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingProfile}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-accent hover:bg-accent-hover disabled:opacity-50 text-black font-semibold text-xs uppercase tracking-[0.18em] px-5 py-3 transition-colors"
          >
            {savingProfile ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>{t.account.saving}</span>
              </>
            ) : (
              <>
                <Save size={14} />
                <span>{t.account.saveProfile}</span>
              </>
            )}
          </button>
        </form>
      </section>

      {/* Security / Change Password Card */}
      <section className="rounded-lg bg-[#0c0c0c] border border-[#1f1f1f] p-6 sm:p-8 shadow-2xl shadow-black/50 space-y-5">
        <h2 className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-neutral-300">
          {t.account.passwordSectionTitle}
        </h2>

        {passwordError && (
          <AuthStatusBanner variant="error" message={passwordError} />
        )}
        {passwordSuccess && (
          <AuthStatusBanner variant="success" message={passwordSuccess} />
        )}

        <form onSubmit={handlePasswordSave} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="acc-new-password"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.account.newPasswordLabel}
              </label>
              <input
                id="acc-new-password"
                type="password"
                autoComplete="new-password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={t.auth.passwordPlaceholder}
                disabled={savingPassword}
                className="w-full rounded-md bg-[#111111] border border-[#262626] focus:border-accent focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-colors disabled:opacity-50"
              />
            </div>

            <div>
              <label
                htmlFor="acc-confirm-new-password"
                className="block font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2"
              >
                {t.account.confirmNewPasswordLabel}
              </label>
              <input
                id="acc-confirm-new-password"
                type="password"
                autoComplete="new-password"
                required
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                placeholder={t.auth.passwordPlaceholder}
                disabled={savingPassword}
                className="w-full rounded-md bg-[#111111] border border-[#262626] focus:border-accent focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 transition-colors disabled:opacity-50"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingPassword}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-neutral-700 hover:border-neutral-500 bg-[#141414] hover:bg-[#1c1c1c] disabled:opacity-50 text-white font-medium text-xs uppercase tracking-[0.18em] px-5 py-3 transition-colors"
          >
            {savingPassword ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>{t.account.updatingPassword}</span>
              </>
            ) : (
              <>
                <KeyRound size={14} />
                <span>{t.account.updatePassword}</span>
              </>
            )}
          </button>
        </form>
      </section>
    </div>
  );
}
