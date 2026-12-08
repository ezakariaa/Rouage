export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export const COMPANY_SIZES = ["1-9", "10-49", "50-249", "250+"] as const;
export const NEEDS = ["audit", "automatisation", "agent-ia", "outil-sur-mesure", "formation", "autre"] as const;

export interface ContactInput {
  name: string;
  email: string;
  company: string;
  phone: string;
  size: (typeof COMPANY_SIZES)[number];
  needs: (typeof NEEDS)[number][];
  message: string;
  consent: true;
  website: string; // honeypot
}

export interface DiagnosticInput {
  email: string;
  company: string;
  answers: Record<string, number>;
  score: number;
  level: string;
  consent: true;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim();
  return s.length <= max ? s : null;
}

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function validateContact(data: unknown): Result<ContactInput> {
  if (!isObject(data)) return { ok: false, error: "Données invalides." };

  const name = str(data.name, 120);
  const email = str(data.email, 200);
  const company = str(data.company, 160);
  const phone = str(data.phone ?? "", 30);
  const message = str(data.message, 5000);
  const website = str(data.website ?? "", 200) ?? "";

  if (!name) return { ok: false, error: "Le nom est requis." };
  if (!email || !EMAIL_RE.test(email)) return { ok: false, error: "E-mail invalide." };
  if (!company) return { ok: false, error: "Le nom de la société est requis." };
  if (phone === null) return { ok: false, error: "Téléphone invalide." };
  if (!message || message.length < 10) return { ok: false, error: "Merci de décrire votre besoin (10 caractères min.)." };

  const size = data.size;
  if (typeof size !== "string" || !(COMPANY_SIZES as readonly string[]).includes(size)) {
    return { ok: false, error: "Taille d'entreprise invalide." };
  }

  const needs = data.needs;
  if (!Array.isArray(needs) || needs.length === 0 || !needs.every((n) => (NEEDS as readonly string[]).includes(n))) {
    return { ok: false, error: "Sélectionnez au moins un besoin." };
  }

  if (data.consent !== true) return { ok: false, error: "Le consentement RGPD est requis." };

  return {
    ok: true,
    value: {
      name,
      email: email.toLowerCase(),
      company,
      phone,
      size: size as ContactInput["size"],
      needs: [...new Set(needs)] as ContactInput["needs"],
      message,
      consent: true,
      website,
    },
  };
}

export function validateDiagnostic(data: unknown): Result<DiagnosticInput> {
  if (!isObject(data)) return { ok: false, error: "Données invalides." };

  const email = str(data.email, 200);
  const company = str(data.company, 160);
  const level = str(data.level, 60);
  if (!email || !EMAIL_RE.test(email)) return { ok: false, error: "E-mail invalide." };
  if (!company) return { ok: false, error: "Le nom de la société est requis." };
  if (!level) return { ok: false, error: "Niveau invalide." };

  const score = data.score;
  if (typeof score !== "number" || !Number.isFinite(score) || score < 0 || score > 100) {
    return { ok: false, error: "Score invalide." };
  }

  if (!isObject(data.answers)) return { ok: false, error: "Réponses invalides." };
  const answers: Record<string, number> = {};
  const entries = Object.entries(data.answers);
  if (entries.length === 0 || entries.length > 20) return { ok: false, error: "Réponses invalides." };
  for (const [k, v] of entries) {
    if (k.length > 40 || typeof v !== "number" || v < 0 || v > 4) {
      return { ok: false, error: "Réponses invalides." };
    }
    answers[k] = v;
  }

  if (data.consent !== true) return { ok: false, error: "Le consentement RGPD est requis." };

  return { ok: true, value: { email: email.toLowerCase(), company, answers, score: Math.round(score), level, consent: true } };
}
