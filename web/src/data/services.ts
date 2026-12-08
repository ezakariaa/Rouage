export interface Service {
  slug: string;
  icon: string; // classe bootstrap-icons
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  examples: string[];
}

export const services: Service[] = [
  {
    slug: "audit",
    icon: "bi-search",
    title: "Audit IA & feuille de route",
    tagline: "Identifier où l'IA crée vraiment de la valeur chez vous.",
    description:
      "Nous analysons vos processus, vos outils et vos données pour repérer les tâches répétitives, les goulets d'étranglement et les opportunités d'automatisation. Vous repartez avec une feuille de route priorisée par impact et effort.",
    deliverables: [
      "Cartographie des processus et des irritants",
      "Évaluation de la maturité data & IA",
      "Liste de cas d'usage chiffrés (gain de temps, coût, risque)",
      "Feuille de route sur 3, 6 et 12 mois",
      "Points de vigilance RGPD & AI Act",
    ],
    examples: ["Atelier de cadrage avec la direction", "Entretiens métiers", "Restitution et plan d'action"],
  },
  {
    slug: "automatisation",
    icon: "bi-lightning-charge",
    title: "Automatisation & scripts",
    tagline: "Supprimer les tâches manuelles à faible valeur.",
    description:
      "Scripts, connecteurs et workflows qui relient vos outils entre eux : extraction de données, génération de documents, synchronisation CRM/ERP, rapports automatiques. Robustes, documentés et maintenables.",
    deliverables: [
      "Scripts Node.js / Python sur mesure",
      "Workflows no-code / low-code (Make, n8n, Zapier)",
      "Connecteurs API entre vos logiciels",
      "Tableaux de bord et alertes automatiques",
    ],
    examples: ["Saisie de factures automatisée", "Reporting hebdomadaire généré seul", "Synchronisation boutique ↔ comptabilité"],
  },
  {
    slug: "agent-ia",
    icon: "bi-robot",
    title: "Intégration d'agents IA",
    tagline: "Des assistants qui travaillent avec vos équipes.",
    description:
      "Nous concevons et déployons des agents IA connectés à vos données et à vos outils : support client, qualification de leads, recherche documentaire, traitement d'e-mails. Avec garde-fous, supervision humaine et mesure de la qualité.",
    deliverables: [
      "Agents conversationnels (site, Teams, Slack, WhatsApp)",
      "Assistants internes sur votre base documentaire (RAG)",
      "Agents d'action reliés à vos outils (CRM, agenda, ERP)",
      "Évaluation, journalisation et contrôle des coûts",
    ],
    examples: ["Assistant SAV 24/7", "Tri et réponse aux e-mails entrants", "Copilote commercial"],
  },
  {
    slug: "outil-sur-mesure",
    icon: "bi-tools",
    title: "Outils sur mesure",
    tagline: "Des applications métier pensées pour vos usages.",
    description:
      "Quand aucun logiciel du marché ne convient, nous développons l'outil adapté : application web, back-office, extension, intégrant l'IA là où elle est utile. Stack moderne (React, Node.js, TypeScript, Firebase).",
    deliverables: [
      "Applications web et back-offices",
      "Extraction et analyse de documents (PDF, devis, contrats)",
      "Génération de contenus contrôlée",
      "Hébergement, maintenance et évolutions",
    ],
    examples: ["Générateur de devis assisté", "Portail client", "Outil d'analyse d'appels d'offres"],
  },
  {
    slug: "formation",
    icon: "bi-mortarboard",
    title: "Formation & accompagnement",
    tagline: "Rendre vos équipes autonomes.",
    description:
      "Ateliers pratiques pour adopter les outils d'IA générative au quotidien, en toute sécurité : bonnes pratiques de prompt, cas concrets par métier, charte d'usage interne.",
    deliverables: [
      "Ateliers par métier (direction, commerce, RH, support…)",
      "Charte d'usage de l'IA en entreprise",
      "Accompagnement au changement",
    ],
    examples: ["Demi-journée de sensibilisation", "Programme sur 4 semaines", "Référents IA internes"],
  },
];

export const steps = [
  {
    icon: "bi-chat-dots",
    title: "Échange découverte",
    text: "30 minutes, gratuit et sans engagement, pour comprendre votre activité et vos priorités.",
  },
  {
    icon: "bi-clipboard-data",
    title: "Audit",
    text: "Analyse des processus et des données, puis cas d'usage priorisés par retour sur investissement.",
  },
  {
    icon: "bi-gear-wide-connected",
    title: "Intégration",
    text: "Développement itératif : un premier gain livré en quelques semaines, puis on étend.",
  },
  {
    icon: "bi-graph-up-arrow",
    title: "Suivi & mesure",
    text: "Indicateurs de performance, maintenance et amélioration continue de vos solutions.",
  },
];

export const commitments = [
  { icon: "bi-shield-check", title: "RGPD by design", text: "Données hébergées en Europe, minimisation, traçabilité." },
  { icon: "bi-bullseye", title: "ROI mesurable", text: "Chaque projet démarre avec des indicateurs définis ensemble." },
  { icon: "bi-unlock", title: "Pas d'enfermement", text: "Code et documentation vous appartiennent." },
  { icon: "bi-people", title: "Humain dans la boucle", text: "L'IA assiste vos équipes, elle ne les remplace pas à l'aveugle." },
];
