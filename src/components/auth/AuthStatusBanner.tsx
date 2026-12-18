"use client";

import React from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

interface AuthStatusBannerProps {
  variant: "error" | "success" | "warning";
  title?: string;
  message: string;
}

const STYLES = {
  error: {
    container: "border-red-500/35 bg-red-950/35 text-red-200",
    icon: AlertCircle,
    iconClass: "text-red-400",
  },
  success: {
    container: "border-accent/40 bg-emerald-950/40 text-emerald-100",
    icon: CheckCircle2,
    iconClass: "text-accent",
  },
  warning: {
    container: "border-amber-500/35 bg-amber-950/30 text-amber-100",
    icon: Info,
    iconClass: "text-amber-400",
  },
} as const;

export function AuthStatusBanner({
  variant,
  title,
  message,
}: AuthStatusBannerProps) {
  const style = STYLES[variant];
  const Icon = style.icon;

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`rounded-md border px-4 py-3 text-xs sm:text-sm flex items-start gap-3 ${style.container}`}
    >
      <Icon size={16} className={`mt-0.5 shrink-0 ${style.iconClass}`} />
      <div className="space-y-1">
        {title && <p className="font-semibold tracking-wide">{title}</p>}
        <p className="leading-relaxed opacity-90">{message}</p>
      </div>
    </div>
  );
}
