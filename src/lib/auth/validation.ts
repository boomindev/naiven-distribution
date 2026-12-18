import type { Language } from "@/data/translations";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validatePassword(password: string): {
  valid: boolean;
  reason?: "too_short" | "too_long";
} {
  if (password.length < 8) {
    return { valid: false, reason: "too_short" };
  }
  if (password.length > 128) {
    return { valid: false, reason: "too_long" };
  }
  return { valid: true };
}

/**
 * Ensures post-login redirects stay on-origin to prevent open-redirect bugs.
 */
export function sanitizeRedirectPath(raw: string | null | undefined): string {
  if (!raw) return "/dashboard";
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
    return "/dashboard";
  }
  return trimmed;
}

export function mapAuthError(message: string, lang: Language): string {
  const lower = message.toLowerCase();

  if (lower.includes("invalid login credentials")) {
    return lang === "es"
      ? "Correo o contraseña incorrectos."
      : "Invalid email or password.";
  }

  if (lower.includes("email not confirmed")) {
    return lang === "es"
      ? "Debes confirmar tu correo electrónico antes de iniciar sesión. Revisa tu bandeja de entrada."
      : "Please confirm your email address before signing in. Check your inbox.";
  }

  if (
    lower.includes("user already registered") ||
    lower.includes("already been registered")
  ) {
    return lang === "es"
      ? "Ya existe una cuenta registrada con este correo."
      : "An account with this email already exists.";
  }

  if (lower.includes("password") && lower.includes("at least")) {
    return lang === "es"
      ? "La contraseña debe tener al menos 8 caracteres."
      : "Password must be at least 8 characters long.";
  }

  if (lower.includes("new password should be different")) {
    return lang === "es"
      ? "La nueva contraseña debe ser diferente a la actual."
      : "The new password must be different from the current one.";
  }

  if (lower.includes("rate limit") || lower.includes("too many requests")) {
    return lang === "es"
      ? "Demasiados intentos. Espera un momento e inténtalo de nuevo."
      : "Too many attempts. Please wait a moment and try again.";
  }

  if (lower.includes("invalid email")) {
    return lang === "es"
      ? "El formato del correo electrónico no es válido."
      : "Invalid email address format.";
  }

  return lang === "es"
    ? "Ocurrió un error inesperado. Inténtalo de nuevo."
    : "An unexpected error occurred. Please try again.";
}
