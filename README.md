# Rouage — Audit & intégration IA

> **L'IA comme rouage de votre performance.**
> Site web de Rouage, société française qui accompagne les PME et ETI dans l'audit et l'intégration de
> l'intelligence artificielle : automatisation par scripts, agents IA, outils sur mesure et formation.

🌐 **En ligne :** https://rouage-73390.web.app

---

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Architecture](#architecture)
- [Structure du projet](#structure-du-projet)
- [Démarrage rapide](#démarrage-rapide)
- [Variables d'environnement](#variables-denvironnement)
- [Scripts disponibles](#scripts-disponibles)
- [Déploiement](#déploiement)
- [Données & RGPD](#données--rgpd)
- [Personnaliser le contenu](#personnaliser-le-contenu)
- [Feuille de route](#feuille-de-route)

---

## Fonctionnalités

| Page | Contenu |
|---|---|
| **Accueil** (`/`) | Hero plein écran avec fond animé (réseau neuronal sur canvas), services, cas d'usage par métier, méthode en 4 étapes, engagements |
| **Services** (`/services`) | Fiche détaillée de chaque offre : audit IA, automatisation & scripts, agents IA, outils sur mesure, formation |
| **Méthode** (`/methode`) | Démarche d'accompagnement et FAQ |
| **Diagnostic gratuit** (`/diagnostic`) | Questionnaire de 6 questions → score de maturité IA /100, niveau et recommandations, puis demande d'analyse personnalisée |
| **Contact** (`/contact`) | Formulaire de demande d'audit validé côté client et côté serveur, consentement RGPD, anti-spam (pot de miel) |
| **Mentions légales / Confidentialité** | Pages légales (à compléter) |

Côté interface :

- header transparent qui devient opaque au défilement ;
- design responsive (mobile → grand écran) basé sur un thème Bootstrap personnalisé ;
- animation du hero mise en pause hors écran ou onglet masqué, et désactivée avec `prefers-reduced-motion` ;
- police Inter auto-hébergée (aucun appel à Google Fonts).

## Stack technique

| Couche | Technologies |
|---|---|
| Front-end | [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org), [Vite](https://vite.dev), [React Router](https://reactrouter.com) |
| UI | [Bootstrap 5](https://getbootstrap.com) + [React-Bootstrap](https://react-bootstrap.github.io), [Bootstrap Icons](https://icons.getbootstrap.com), SCSS |
| Back-end | [Firebase Cloud Functions v2](https://firebase.google.com/docs/functions) (Node.js 22, TypeScript) |
| Base de données | [Cloud Firestore](https://firebase.google.com/docs/firestore) |
| Hébergement | [Firebase Hosting](https://firebase.google.com/docs/hosting) |

## Architecture

```
 Navigateur (React SPA)                Firebase (Europe)
┌──────────────────────┐   HTTPS     ┌─────────────────────────────┐
│ Formulaire contact   │ ─callable─▶ │ submitContact     (europe-  │──▶ Firestore « leads »
│ Diagnostic IA        │ ─callable─▶ │ submitDiagnostic   west1)   │──▶ Firestore « diagnostics »
└──────────────────────┘             └─────────────────────────────┘
          ▲                                         │
          └──────── Firebase Hosting (SPA) ◀────────┘
```

- Le navigateur **n'accède jamais directement à Firestore** : les règles ([firestore.rules](firestore.rules)) refusent toute lecture et écriture côté client.
- Toutes les écritures passent par des **Cloud Functions callables**. Elles revalident les données ([functions/src/validation.ts](functions/src/validation.ts)) et ajoutent l'horodatage serveur.

## Structure du projet

```
.
├── web/                        # Front-end React
│   ├── public/                 # favicon, fichiers statiques
│   └── src/
│       ├── components/         # Header, Footer, Layout, HeroBackground, CtaBanner…
│       ├── pages/              # Home, Services, Methode, Diagnostic, Contact, pages légales
│       ├── data/               # Contenus éditables : services, étapes, questions du diagnostic
│       ├── lib/firebase.ts     # Initialisation Firebase + appels aux Cloud Functions
│       └── styles/main.scss    # Thème Bootstrap (couleurs, typographie, hero…)
├── functions/                  # Cloud Functions (Node.js / TypeScript)
│   └── src/
│       ├── index.ts            # submitContact, submitDiagnostic
│       └── validation.ts       # Validation serveur
├── firebase.json               # Hosting, Functions, Firestore, émulateurs
├── firestore.rules             # Règles de sécurité
└── package.json                # Scripts racine
```

## Démarrage rapide

### Prérequis

- **Node.js 22+** et npm
- **Firebase CLI** : `npm install -g firebase-tools`
- **Java 11+**, nécessaire à l'émulateur Firestore

### Installation

```bash
git clone https://github.com/ezakariaa/Rouage.git
cd Rouage
npm run install:all                      # installe web/ et functions/
cp web/.env.example web/.env.local       # puis renseigner la config Firebase
```

### Lancer en local

Le développement local utilise les **émulateurs Firebase** : aucune donnée n'est envoyée en production.

```bash
# Terminal 1 — émulateurs Functions + Firestore
npm run emulators

# Terminal 2 — site avec rechargement à chaud
npm run dev
```

| Service | URL |
|---|---|
| Site (Vite) | http://localhost:5173 |
| Interface des émulateurs | http://localhost:4001 (onglet Firestore → collections `leads`, `diagnostics`) |

## Variables d'environnement

À définir dans `web/.env.local`, à partir de [web/.env.example](web/.env.example). Les valeurs se trouvent dans
*Console Firebase → Paramètres du projet → Vos applications*.

| Variable | Description |
|---|---|
| `VITE_FIREBASE_API_KEY` … `VITE_FIREBASE_APP_ID` | Configuration Web du projet Firebase |
| `VITE_FIREBASE_MEASUREMENT_ID` | Optionnel (Analytics non activé, voir [RGPD](#données--rgpd)) |
| `VITE_USE_EMULATORS` | `true` : appelle les émulateurs locaux. `false` : appelle les vraies Cloud Functions |

Pour le build de production, créez `web/.env.production.local` contenant `VITE_USE_EMULATORS=false`.
Les fichiers `.env*.local` sont ignorés par git.

## Scripts disponibles

À lancer depuis la racine :

| Commande | Action |
|---|---|
| `npm run install:all` | Installe les dépendances de `web/` et `functions/` |
| `npm run dev` | Serveur de développement Vite |
| `npm run emulators` | Compile les fonctions et lance les émulateurs Firebase |
| `npm run build` | Compile les fonctions et le site (`web/dist`) |
| `npm run deploy` | Build complet puis `firebase deploy` (site, fonctions et règles) |

## Déploiement

1. **Plan Blaze** activé sur le projet Firebase (obligatoire pour les Cloud Functions).
2. Base **Firestore** créée dans une région européenne (`eur3` ou `europe-west1`).
3. `firebase login`, puis vérifier le projet dans [.firebaserc](.firebaserc).
4. Lancer :

```bash
npm run deploy
# ou séparément :
firebase deploy --only hosting
firebase deploy --only functions
firebase deploy --only firestore
```

## Données & RGPD

- **Hébergement européen** : Firestore en multi-région `eur3` (Belgique et Pays-Bas), fonctions en `europe-west1`.
- **Minimisation** : seules les données utiles au traitement de la demande sont collectées.
- **Consentement explicite** : case obligatoire sur chaque formulaire, vérifiée aussi côté serveur.
- **Aucun cookie de mesure d'audience** : Google Analytics n'est pas activé. Si vous l'activez, il faut ajouter un bandeau de consentement (exigence CNIL).
- **Aucun accès client à la base** : lecture et écriture uniquement via le SDK Admin des Cloud Functions.

## Personnaliser le contenu

| À modifier | Fichier |
|---|---|
| Services, livrables, étapes, engagements | [web/src/data/services.ts](web/src/data/services.ts) |
| Questions et niveaux du diagnostic | [web/src/data/diagnostic.ts](web/src/data/diagnostic.ts) |
| Couleurs, typographie, hero | [web/src/styles/main.scss](web/src/styles/main.scss) |
| Animation du hero (densité, vitesse, couleurs) | [web/src/components/HeroBackground.tsx](web/src/components/HeroBackground.tsx) |
| Mentions légales (SIRET, adresse…) | [web/src/pages/MentionsLegales.tsx](web/src/pages/MentionsLegales.tsx) |

## Feuille de route

- [ ] Déployer les Cloud Functions (activer le plan Blaze)
- [ ] Compléter les mentions légales et faire relire la politique de confidentialité
- [ ] Notification e-mail à chaque nouvelle demande (extension *Trigger Email* ou trigger `onDocumentCreated`)
- [ ] Espace d'administration pour consulter et suivre les demandes
- [ ] Firebase App Check contre le spam
- [ ] Nom de domaine personnalisé
- [ ] Pré-rendu des pages pour le référencement (SEO)

---

© Rouage — Tous droits réservés.
