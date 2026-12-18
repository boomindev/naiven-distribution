export type Language = "en" | "es";

export interface TranslationContent {
  nav: {
    home: string;
    artists: string;
    services: string;
    partners: string;
    contact: string;
    login: string;
    dashboard: string;
    account: string;
    logout: string;
    switchLang: string;
    menuOpen: string;
    menuClose: string;
  };
  auth: {
    notConfiguredTitle: string;
    notConfiguredText: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    artistNameLabel: string;
    artistNamePlaceholder: string;
    showPassword: string;
    hidePassword: string;
    loginTitle: string;
    loginSubtitle: string;
    loginButton: string;
    loggingIn: string;
    noAccount: string;
    goToRegister: string;
    registerTitle: string;
    registerSubtitle: string;
    registerButton: string;
    registering: string;
    hasAccount: string;
    goToLogin: string;
    registerSuccessConfirm: string;
    invalidEmail: string;
    passwordTooShort: string;
    passwordTooLong: string;
    passwordsMismatch: string;
    nameRequired: string;
    callbackFailed: string;
  };
  account: {
    title: string;
    subtitle: string;
    sessionBadge: string;
    memberSince: string;
    emailLabel: string;
    profileSectionTitle: string;
    profileUpdated: string;
    saveProfile: string;
    saving: string;
    passwordSectionTitle: string;
    newPasswordLabel: string;
    confirmNewPasswordLabel: string;
    updatePassword: string;
    updatingPassword: string;
    passwordUpdated: string;
    signOutButton: string;
    signingOut: string;
    unauthenticatedTitle: string;
    unauthenticatedText: string;
    goToLogin: string;
  };
  dashboard: {
    tabs: {
      myMusic: string;
      upload: string;
      analytics: string;
      royalties: string;
    };
    uploadPreview: {
      title: string;
      releaseType: string;
      primaryArtist: string;
      stores: string;
      trackTitle: string;
      audioFile: string;
      coverArt: string;
      submitButton: string;
    };
    releasesTitle: string;
    modal: {
      title: string;
      description: string;
      accountButton: string;
      contactLink: string;
      signOutButton: string;
    };
  };
  footer: {
    rights: string;
    tagline: string;
    allRightsReserved: string;
  };
  home: {
    badge: string;
    headline: string;
    subheadline: string;
    applyButton: string;
    rosterButton: string;
  };
  artists: {
    title: string;
    subtitle: string;
    verifiedBadge: string;
    profileButton: string;
    emptyNote: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: {
      id: string;
      title: string;
      description: string;
    }[];
  };
  partners: {
    title: string;
    subtitle: string;
    deliveryNote: string;
  };
  contact: {
    title: string;
    subtitle: string;
    emailAddressLabel: string;
    emailAddress: string;
    generalSupportLabel: string;
    generalSupportText: string;
    copyEmail: string;
    copiedEmail: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  en: {
    nav: {
      home: "Home",
      artists: "Artists",
      services: "Services",
      partners: "Partners",
      contact: "Contact",
      login: "Sign In",
      dashboard: "Dashboard",
      account: "Account",
      logout: "Sign Out",
      switchLang: "Language",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    auth: {
      notConfiguredTitle: "Supabase not configured yet",
      notConfiguredText:
        "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file to activate authentication.",
      emailLabel: "EMAIL ADDRESS",
      emailPlaceholder: "artist@domain.com",
      passwordLabel: "PASSWORD",
      passwordPlaceholder: "Minimum 8 characters",
      confirmPasswordLabel: "CONFIRM PASSWORD",
      nameLabel: "FULL NAME",
      namePlaceholder: "Your name",
      artistNameLabel: "ARTIST / PROJECT NAME (OPTIONAL)",
      artistNamePlaceholder: "e.g. Naiven Artist",
      showPassword: "Show password",
      hidePassword: "Hide password",
      loginTitle: "SIGN IN",
      loginSubtitle: "Access your Naiven Distribution account.",
      loginButton: "SIGN IN",
      loggingIn: "SIGNING IN...",
      noAccount: "Don't have an account?",
      goToRegister: "Create account",
      registerTitle: "CREATE ACCOUNT",
      registerSubtitle: "Register to manage your profile with Naiven Distribution.",
      registerButton: "CREATE ACCOUNT",
      registering: "CREATING ACCOUNT...",
      hasAccount: "Already have an account?",
      goToLogin: "Sign in",
      registerSuccessConfirm:
        "Account created. Check your email inbox to confirm your address before signing in.",
      invalidEmail: "Please enter a valid email address.",
      passwordTooShort: "Password must be at least 8 characters.",
      passwordTooLong: "Password cannot exceed 128 characters.",
      passwordsMismatch: "Passwords do not match.",
      nameRequired: "Please enter your name.",
      callbackFailed: "Could not verify your authentication link. Please try signing in again.",
    },
    account: {
      title: "YOUR ACCOUNT",
      subtitle: "Manage your personal details and security settings.",
      sessionBadge: "ACTIVE SESSION",
      memberSince: "Member since",
      emailLabel: "EMAIL",
      profileSectionTitle: "PROFILE DETAILS",
      profileUpdated: "Profile updated successfully.",
      saveProfile: "SAVE CHANGES",
      saving: "SAVING...",
      passwordSectionTitle: "CHANGE PASSWORD",
      newPasswordLabel: "NEW PASSWORD",
      confirmNewPasswordLabel: "CONFIRM NEW PASSWORD",
      updatePassword: "UPDATE PASSWORD",
      updatingPassword: "UPDATING...",
      passwordUpdated: "Password updated successfully.",
      signOutButton: "SIGN OUT",
      signingOut: "SIGNING OUT...",
      unauthenticatedTitle: "Session required",
      unauthenticatedText: "Sign in to view and manage your account.",
      goToLogin: "GO TO SIGN IN",
    },
    dashboard: {
      tabs: {
        myMusic: "My Music",
        upload: "Upload",
        analytics: "Stats",
        royalties: "Bank",
      },
      uploadPreview: {
        title: "New Release",
        releaseType: "Single",
        primaryArtist: "Artist name",
        stores: "Stores",
        trackTitle: "Track 1",
        audioFile: "Audio file (.wav)",
        coverArt: "Cover art (3000×3000)",
        submitButton: "Continue",
      },
      releasesTitle: "Releases",
      modal: {
        title: "We're verifying your account",
        description:
          "Thanks for joining Naiven. We're reviewing your profile and will email you as soon as your portal is ready.",
        accountButton: "Account",
        contactLink: "Need help?",
        signOutButton: "Sign out",
      },
    },
    footer: {
      rights: "All rights reserved.",
      tagline: "Boutique digital music distribution for independent creators.",
      allRightsReserved: "© 2026 Naiven Distribution. All rights reserved.",
    },
    home: {
      badge: "DIGITAL MUSIC DISTRIBUTION",
      headline: "WE CONNECT YOUR MUSIC TO THE WORLD.",
      subheadline:
        "Direct digital distribution, artist profile management, and strategic release planning built to elevate independent music.",
      applyButton: "APPLY NOW",
      rosterButton: "VIEW ROSTER",
    },
    artists: {
      title: "Our Roster",
      subtitle: "A curated collective of independent musicians, producers, and songwriters.",
      verifiedBadge: "Spotify Verified Artist",
      profileButton: "Spotify Profile",
      emptyNote: "New artist profiles are added upon release confirmation.",
    },
    services: {
      title: "Our Services",
      subtitle: "Focused infrastructure designed for clarity, control, and musical momentum.",
      items: [
        {
          id: "distribution",
          title: "Digital Distribution",
          description:
            "Delivery of your music to key platforms including Spotify, Apple Music, YouTube Music, and Amazon Music.",
        },
        {
          id: "management",
          title: "Profile Management",
          description:
            "Hands-on assistance with artist profile verification and catalogue administration across digital streaming services.",
        },
        {
          id: "strategy",
          title: "Support & Strategy",
          description:
            "Tailored guidance to plan your release schedules and maximize the visibility of every single.",
        },
      ],
    },
    partners: {
      title: "Our Partners",
      subtitle: "Delivering your catalog directly across major global streaming services.",
      deliveryNote:
        "Global ingest protocols ensure releases are delivered accurately and on schedule to premier DSPs.",
    },
    contact: {
      title: "CONTACT US",
      subtitle: "Get in touch with our team for distribution inquiries or support.",
      emailAddressLabel: "EMAIL ADDRESS",
      emailAddress: "contact@naivendistribution.com",
      generalSupportLabel: "GENERAL SUPPORT",
      generalSupportText: "Responses within 24 to 48 business hours.",
      copyEmail: "Copy",
      copiedEmail: "Copied",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      artists: "Artistas",
      services: "Servicios",
      partners: "Plataformas",
      contact: "Contacto",
      login: "Iniciar sesión",
      dashboard: "Panel",
      account: "Cuenta",
      logout: "Cerrar sesión",
      switchLang: "Idioma",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
    },
    auth: {
      notConfiguredTitle: "Supabase aún no está configurado",
      notConfiguredText:
        "Agrega NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en tu archivo .env.local para activar la autenticación.",
      emailLabel: "CORREO ELECTRÓNICO",
      emailPlaceholder: "artista@dominio.com",
      passwordLabel: "CONTRASEÑA",
      passwordPlaceholder: "Mínimo 8 caracteres",
      confirmPasswordLabel: "CONFIRMAR CONTRASEÑA",
      nameLabel: "NOMBRE COMPLETO",
      namePlaceholder: "Tu nombre",
      artistNameLabel: "NOMBRE ARTÍSTICO / PROYECTO (OPCIONAL)",
      artistNamePlaceholder: "Ej. Artista Naiven",
      showPassword: "Mostrar contraseña",
      hidePassword: "Ocultar contraseña",
      loginTitle: "INICIAR SESIÓN",
      loginSubtitle: "Accede a tu cuenta de Naiven Distribution.",
      loginButton: "ENTRAR",
      loggingIn: "INICIANDO SESIÓN...",
      noAccount: "¿No tienes cuenta?",
      goToRegister: "Crear cuenta",
      registerTitle: "CREAR CUENTA",
      registerSubtitle: "Regístrate para gestionar tu perfil en Naiven Distribution.",
      registerButton: "CREAR CUENTA",
      registering: "CREANDO CUENTA...",
      hasAccount: "¿Ya tienes una cuenta?",
      goToLogin: "Inicia sesión",
      registerSuccessConfirm:
        "Cuenta creada. Revisa tu correo electrónico para confirmar tu cuenta antes de iniciar sesión.",
      invalidEmail: "Ingresa un correo electrónico válido.",
      passwordTooShort: "La contraseña debe tener al menos 8 caracteres.",
      passwordTooLong: "La contraseña no puede superar los 128 caracteres.",
      passwordsMismatch: "Las contraseñas no coinciden.",
      nameRequired: "Ingresa tu nombre.",
      callbackFailed:
        "No se pudo verificar el enlace de autenticación. Intenta iniciar sesión nuevamente.",
    },
    account: {
      title: "TU CUENTA",
      subtitle: "Administra tus datos personales y la seguridad de tu sesión.",
      sessionBadge: "SESIÓN ACTIVA",
      memberSince: "Miembro desde",
      emailLabel: "CORREO",
      profileSectionTitle: "DATOS DEL PERFIL",
      profileUpdated: "Perfil actualizado correctamente.",
      saveProfile: "GUARDAR CAMBIOS",
      saving: "GUARDANDO...",
      passwordSectionTitle: "CAMBIAR CONTRASEÑA",
      newPasswordLabel: "NUEVA CONTRASEÑA",
      confirmNewPasswordLabel: "CONFIRMAR NUEVA CONTRASEÑA",
      updatePassword: "ACTUALIZAR CONTRASEÑA",
      updatingPassword: "ACTUALIZANDO...",
      passwordUpdated: "Contraseña actualizada correctamente.",
      signOutButton: "CERRAR SESIÓN",
      signingOut: "CERRANDO SESIÓN...",
      unauthenticatedTitle: "Sesión requerida",
      unauthenticatedText: "Inicia sesión para ver y administrar tu cuenta.",
      goToLogin: "IR A INICIAR SESIÓN",
    },
    dashboard: {
      tabs: {
        myMusic: "Mi Música",
        upload: "Subir",
        analytics: "Estadísticas",
        royalties: "Pagos",
      },
      uploadPreview: {
        title: "Nuevo lanzamiento",
        releaseType: "Single",
        primaryArtist: "Nombre del artista",
        stores: "Plataformas",
        trackTitle: "Track 1",
        audioFile: "Archivo de audio (.wav)",
        coverArt: "Portada (3000×3000)",
        submitButton: "Continuar",
      },
      releasesTitle: "Lanzamientos",
      modal: {
        title: "Estamos verificando tu cuenta",
        description:
          "Gracias por registrarte en Naiven. Estamos revisando tu perfil y te avisaremos por correo apenas tengas acceso.",
        accountButton: "Mi cuenta",
        contactLink: "¿Necesitas ayuda?",
        signOutButton: "Cerrar sesión",
      },
    },
    footer: {
      rights: "Todos los derechos reservados.",
      tagline: "Distribuidora musical digital boutique para creadores independientes.",
      allRightsReserved: "© 2026 Naiven Distribution. All rights reserved.",
    },
    home: {
      badge: "DIGITAL MUSIC DISTRIBUTION",
      headline: "WE CONNECT YOUR MUSIC TO THE WORLD.",
      subheadline:
        "Distribución digital directa, gestión de perfiles de artista y planificación estratégica para potenciar la música independiente.",
      applyButton: "APPLY NOW",
      rosterButton: "VIEW ROSTER",
    },
    artists: {
      title: "Our Roster",
      subtitle: "Un colectivo seleccionado de músicos, productores y compositores independientes.",
      verifiedBadge: "Spotify Verified Artist",
      profileButton: "Spotify Profile",
      emptyNote: "Se incorporan nuevos perfiles con cada confirmación de lanzamiento.",
    },
    services: {
      title: "Our Services",
      subtitle: "Infraestructura enfocada diseñada para brindar claridad, control y alcance a tu música.",
      items: [
        {
          id: "distribution",
          title: "Digital Distribution",
          description:
            "Entrega de música a plataformas como Spotify, Apple Music, YouTube Music y Amazon Music.",
        },
        {
          id: "management",
          title: "Profile Management",
          description:
            "Ayuda con verificación de perfiles de artista y administración de catálogo en las principales tiendas digitales.",
        },
        {
          id: "strategy",
          title: "Support & Strategy",
          description:
            "Guía para planificar lanzamientos y maximizar el alcance de cada single.",
        },
      ],
    },
    partners: {
      title: "Our Partners",
      subtitle: "Entregamos tu catálogo en los principales servicios de streaming del mundo.",
      deliveryNote:
        "Protocolos de entrega directa que aseguran la puntualidad y fidelidad de cada lanzamiento.",
    },
    contact: {
      title: "CONTACT US",
      subtitle: "Ponte en contacto con nuestro equipo para consultas de distribución o soporte.",
      emailAddressLabel: "EMAIL ADDRESS",
      emailAddress: "contact@naivendistribution.com",
      generalSupportLabel: "GENERAL SUPPORT",
      generalSupportText: "Respuestas en un plazo de 24 a 48 horas hábiles.",
      copyEmail: "Copiar",
      copiedEmail: "Copiado",
    },
  },
};
