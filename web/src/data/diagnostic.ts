export interface Question {
  id: string;
  label: string;
  options: string[]; // index 0 = moins mature, 4 = plus mature
}

export const questions: Question[] = [
  {
    id: "repetitif",
    label: "Quelle part du temps de vos équipes est consacrée à des tâches répétitives (saisie, copier-coller, relances) ?",
    options: ["Plus de 50 %", "30 à 50 %", "15 à 30 %", "5 à 15 %", "Moins de 5 %"],
  },
  {
    id: "outils",
    label: "Vos outils (CRM, ERP, comptabilité, e-mail…) sont-ils connectés entre eux ?",
    options: ["Pas du tout", "Quelques exports manuels", "Partiellement", "Majoritairement", "Entièrement automatisés"],
  },
  {
    id: "donnees",
    label: "Vos données sont-elles centralisées et exploitables ?",
    options: ["Dispersées (fichiers, e-mails)", "Quelques tableurs partagés", "Un outil principal", "Base structurée", "Entrepôt de données + tableaux de bord"],
  },
  {
    id: "usage-ia",
    label: "Vos équipes utilisent-elles des outils d'IA générative ?",
    options: ["Jamais", "Ponctuellement, à titre perso", "Quelques usages tolérés", "Usage encadré par une charte", "Intégrée aux processus"],
  },
  {
    id: "process",
    label: "Vos processus clés sont-ils documentés ?",
    options: ["Non, tout est dans les têtes", "Rarement", "Pour certains", "Pour la plupart", "Oui, et mis à jour"],
  },
  {
    id: "competences",
    label: "Disposez-vous de compétences techniques en interne (dev, data) ?",
    options: ["Aucune", "Un profil « débrouillard »", "Un prestataire ponctuel", "Une petite équipe", "Une équipe dédiée"],
  },
];

export interface Level {
  min: number;
  name: string;
  summary: string;
  recommendations: string[];
}

export const levels: Level[] = [
  {
    min: 0,
    name: "Débutant",
    summary: "Fort potentiel de gains rapides : beaucoup de tâches manuelles peuvent être automatisées simplement.",
    recommendations: [
      "Cartographier 3 à 5 processus chronophages",
      "Automatiser une première tâche simple (quick win)",
      "Sensibiliser les équipes aux usages sûrs de l'IA",
    ],
  },
  {
    min: 35,
    name: "Intermédiaire",
    summary: "Les bases sont là. Connecter vos outils et structurer vos données débloquera les premiers agents IA.",
    recommendations: [
      "Relier vos outils principaux via API ou workflows",
      "Centraliser les données clés",
      "Piloter un premier assistant IA sur un cas ciblé",
    ],
  },
  {
    min: 65,
    name: "Avancé",
    summary: "Vous êtes prêt pour des agents IA intégrés à vos processus et des outils sur mesure à fort impact.",
    recommendations: [
      "Déployer des agents IA connectés à vos systèmes",
      "Mettre en place l'évaluation et la supervision des modèles",
      "Formaliser la gouvernance IA (AI Act, RGPD)",
    ],
  },
];

export function computeScore(answers: Record<string, number>): number {
  const max = questions.length * 4;
  const total = questions.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
  return Math.round((total / max) * 100);
}

export function levelFor(score: number): Level {
  return [...levels].reverse().find((l) => score >= l.min) ?? levels[0];
}
