"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Disc3, Image as ImageIcon, Upload } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

const STORES = ["Spotify", "Apple Music", "YouTube Music", "TikTok", "Amazon"];

export default function DashboardPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const { user, loading, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const artistDisplay =
    (user?.user_metadata?.artist_name as string | undefined)?.trim() ||
    (user?.user_metadata?.full_name as string | undefined)?.trim() ||
    user?.email?.split("@")[0] ||
    t.dashboard.uploadPreview.primaryArtist;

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

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-[480px] w-full rounded-lg bg-[#0c0c0c] border border-[#1f1f1f] animate-pulse" />
      </div>
    );
  }

  const tabs = [
    { label: t.dashboard.tabs.myMusic, active: false },
    { label: t.dashboard.tabs.upload, active: true },
    { label: t.dashboard.tabs.analytics, active: false },
    { label: t.dashboard.tabs.royalties, active: false },
  ];

  return (
    <div className="relative min-h-[calc(100vh-11rem)] max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Blurred DistroKid-style backdrop */}
      <div
        aria-hidden="true"
        className="blur-[6px] opacity-45 pointer-events-none select-none space-y-8"
      >
        {/* Simple underline tab bar */}
        <div className="flex items-center justify-between border-b border-[#1c1c1c]">
          <div className="flex items-center gap-7">
            {tabs.map((tab) => (
              <div
                key={tab.label}
                className={`pb-3 text-sm font-medium border-b-2 ${
                  tab.active
                    ? "border-white text-white"
                    : "border-transparent text-neutral-500"
                }`}
              >
                {tab.label}
              </div>
            ))}
          </div>
          <div className="pb-3 text-xs text-neutral-500">{artistDisplay}</div>
        </div>

        {/* Upload layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-lg bg-[#0c0c0c] border border-[#1c1c1c] p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                {t.dashboard.uploadPreview.title}
              </h2>
              <span className="text-xs text-neutral-400 bg-[#141414] border border-[#242424] rounded px-2.5 py-1">
                {t.dashboard.uploadPreview.releaseType}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs text-neutral-400 mb-2">
                  {t.dashboard.uploadPreview.stores}
                </p>
                <div className="flex flex-wrap gap-2">
                  {STORES.map((store) => (
                    <span
                      key={store}
                      className="inline-flex items-center gap-1.5 rounded bg-[#141414] border border-[#242424] px-2.5 py-1 text-xs text-neutral-300"
                    >
                      <Check size={11} className="text-neutral-400" />
                      {store}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded bg-[#121212] border border-[#222222] px-3.5 py-2.5 text-sm text-neutral-400">
                  {artistDisplay}
                </div>
                <div className="rounded bg-[#121212] border border-[#222222] px-3.5 py-2.5 text-sm text-neutral-500">
                  {t.dashboard.uploadPreview.trackTitle}
                </div>
              </div>

              <div className="rounded border border-[#222222] bg-[#111111] p-4 flex items-center gap-3 text-xs text-neutral-400">
                <Upload size={16} className="text-neutral-400" />
                <span>{t.dashboard.uploadPreview.audioFile}</span>
              </div>
            </div>

            <div className="pt-1">
              <span className="inline-block rounded-md bg-neutral-200 text-black text-xs font-medium px-5 py-2.5">
                {t.dashboard.uploadPreview.submitButton}
              </span>
            </div>
          </div>

          {/* Right column: Artwork + Releases */}
          <div className="space-y-4">
            <div className="rounded-lg bg-[#0c0c0c] border border-[#1c1c1c] p-5 space-y-3">
              <div className="aspect-square rounded bg-[#131313] border border-[#222222] flex flex-col items-center justify-center gap-2 text-neutral-500 text-xs">
                <ImageIcon size={24} />
                <span>{t.dashboard.uploadPreview.coverArt}</span>
              </div>
            </div>

            <div className="rounded-lg bg-[#0c0c0c] border border-[#1c1c1c] p-5 space-y-3">
              <p className="text-xs font-medium text-neutral-400">
                {t.dashboard.releasesTitle}
              </p>
              <div className="flex items-center gap-3 text-xs text-neutral-500">
                <div className="h-9 w-9 rounded bg-[#151515] border border-[#222222] flex items-center justify-center">
                  <Disc3 size={15} />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="h-2.5 w-24 rounded bg-[#1c1c1c]" />
                  <div className="h-2 w-16 rounded bg-[#161616]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simple, calm verification modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="verification-modal-title"
        className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/50"
      >
        <div className="w-full max-w-lg rounded-xl bg-[#0d0d0d] border border-[#222222] p-8 sm:p-10 shadow-2xl shadow-black space-y-6 text-center">
          <div className="space-y-3">
            <h1
              id="verification-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
            >
              {t.dashboard.modal.title}
            </h1>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              {t.dashboard.modal.description}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/account"
              className="inline-flex items-center justify-center rounded-md bg-white hover:bg-neutral-200 text-black font-medium text-xs px-5 py-2.5 transition-colors"
            >
              {t.dashboard.modal.accountButton}
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex items-center justify-center rounded-md border border-[#262626] hover:border-neutral-600 bg-[#141414] text-neutral-300 hover:text-white text-xs px-5 py-2.5 transition-colors disabled:opacity-50"
            >
              {t.dashboard.modal.signOutButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
