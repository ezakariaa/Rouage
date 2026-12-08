import { initializeApp } from "firebase/app";
import { connectFunctionsEmulator, getFunctions, httpsCallable } from "firebase/functions";

const env = import.meta.env;

const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY || "demo-key",
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID || "rouage-2cc08",
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
  // Analytics volontairement non initialisé : nécessiterait un bandeau de consentement (CNIL).
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID,
});

// Même région que les Cloud Functions (functions/src/index.ts).
const functions = getFunctions(app, "europe-west1");

if (env.VITE_USE_EMULATORS === "true") {
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
}

export type CompanySize = "1-9" | "10-49" | "50-249" | "250+";
export type Need = "audit" | "automatisation" | "agent-ia" | "outil-sur-mesure" | "formation" | "autre";

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  phone: string;
  size: CompanySize;
  needs: Need[];
  message: string;
  consent: boolean;
  website: string; // honeypot anti-spam
}

export interface DiagnosticPayload {
  email: string;
  company: string;
  answers: Record<string, number>;
  score: number;
  level: string;
  consent: boolean;
}

interface SubmitResult {
  ok: boolean;
  id?: string;
}

export const submitContact = httpsCallable<ContactPayload, SubmitResult>(functions, "submitContact");
export const submitDiagnostic = httpsCallable<DiagnosticPayload, SubmitResult>(functions, "submitDiagnostic");

/** Extrait un message lisible d'une erreur Firebase callable. */
export function errorMessage(err: unknown): string {
  if (err && typeof err === "object" && "code" in err && "message" in err) {
    const { code, message } = err as { code: string; message: string };
    if (code === "functions/invalid-argument") return message;
  }
  return "Une erreur est survenue. Réessayez ou écrivez-nous directement à contact@rouage.fr.";
}
