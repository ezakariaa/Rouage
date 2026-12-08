import { initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { setGlobalOptions } from "firebase-functions/v2";
import { HttpsError, onCall } from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";
import { validateContact, validateDiagnostic } from "./validation.js";

initializeApp();
const db = getFirestore();

// Hébergement en Europe (Belgique) pour rester conforme au RGPD.
setGlobalOptions({ region: "europe-west1", maxInstances: 10 });

/**
 * Formulaire de contact / demande d'audit.
 * Écrit dans la collection `leads`.
 */
export const submitContact = onCall(async (request) => {
  const result = validateContact(request.data);
  if (!result.ok) {
    throw new HttpsError("invalid-argument", result.error);
  }
  // Pot de miel anti-spam : un humain ne remplit pas ce champ caché.
  if (result.value.website) {
    logger.warn("Spam détecté (honeypot)");
    return { ok: true };
  }

  const { website: _ignored, ...lead } = result.value;
  const ref = await db.collection("leads").add({
    ...lead,
    status: "nouveau",
    source: "site-web",
    createdAt: FieldValue.serverTimestamp(),
  });
  logger.info("Nouveau lead", { id: ref.id, company: lead.company });
  return { ok: true, id: ref.id };
});

/**
 * Diagnostic express de maturité IA.
 * Écrit dans la collection `diagnostics`.
 */
export const submitDiagnostic = onCall(async (request) => {
  const result = validateDiagnostic(request.data);
  if (!result.ok) {
    throw new HttpsError("invalid-argument", result.error);
  }
  const ref = await db.collection("diagnostics").add({
    ...result.value,
    createdAt: FieldValue.serverTimestamp(),
  });
  logger.info("Nouveau diagnostic", { id: ref.id, score: result.value.score });
  return { ok: true, id: ref.id };
});
