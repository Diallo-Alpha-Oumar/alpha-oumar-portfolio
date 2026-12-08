const BASE = import.meta.env.BASE_URL;

/**
 * Projets principaux du portfolio.
 * Les chemins d'images utilisent `BASE` (`import.meta.env.BASE_URL`) pour fonctionner
 * aussi bien en local, sur Render (/) que sur GitHub Pages (/alpha-oumar-portfolio/).
 */
export const projects = [
  {
    id: 'caissepro',
    title: 'CAISSEPRO',
    category: 'SaaS / Gestion commerciale / POS',
    filterGroup: 'saas',
    status: 'Application métier développée',
    shortDescription:
      'Solution de gestion commerciale destinée aux boutiques et commerces pour piloter ventes, stocks, produits et sessions de caisse.',
    technologies: ['Next.js 16', 'React 19', 'Prisma', 'SQLite', 'Zustand', 'PWA'],
    features: [
      'Tableau de bord commercial',
      'Gestion des produits',
      'Gestion des stocks',
      'Point de vente tactile',
      'Enregistrement des ventes',
      'Gestion des paiements',
      'Gestion des clients',
      'Gestion des sessions de caisse',
      'Impression des reçus',
      'Fonctionnement hors connexion',
    ],
    details: {
      context:
        'Les boutiques et commerces de proximité ont besoin d’un outil fiable pour suivre leurs ventes quotidiennes et l’état de leurs stocks sans dépendre d’une connexion internet permanente.',
      problem:
        'La tenue manuelle sur cahier ou sur des outils dispersés entraîne des erreurs de caisse, des ruptures de stock imprévues et une absence de visibilité sur l’activité.',
      solution:
        'Conception d’une application de point de vente et de gestion commerciale installable (PWA) avec caisse tactile, suivi des stocks, gestion des sessions et persistance locale.',
      architecture:
        'Interface React 19 propulsée par Next.js 16, gestion d’état client via Zustand, couche d’accès aux données typée avec Prisma sur base SQLite et capacités hors connexion PWA.',
    },
    image: `${BASE}images/projects/caissepro.webp`,
    imageWidth: 501,
    imageHeight: 345,
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'ul-eval360',
    title: 'UL Éval360',
    category: 'EdTech / Éducation / Évaluation universitaire',
    filterGroup: 'web',
    status: 'En développement — prototype institutionnel',
    shortDescription:
      'Plateforme numérique conçue pour moderniser l’organisation des évaluations universitaires et le suivi des étudiants à l’Université de Labé.',
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL'],
    features: [
      'Organisation des évaluations',
      'Gestion des étudiants',
      'Suivi des participations',
      'Gestion des enseignants',
      'Analyse des résultats',
      'Tableaux de bord institutionnels',
      'Gestion des rôles et permissions',
    ],
    details: {
      context:
        'Projet orienté vers les besoins académiques de l’Université de Labé pour structurer le cycle complet des évaluations universitaires.',
      problem:
        'La planification des évaluations, le suivi des participations et la consolidation des résultats restent complexes lorsque les données sont gérées manuellement.',
      solution:
        'Développement d’une plateforme centralisée offrant des espaces dédiés selon les rôles (administration, enseignants, étudiants) et des tableaux de bord d’analyse.',
      architecture:
        'Frontend React structuré par rôles, API REST Node.js / Express.js avec contrôle des permissions et base relationnelle PostgreSQL pour l’intégrité des données académiques.',
    },
    image: `${BASE}images/projects/ul-eval360.webp`,
    imageWidth: 499,
    imageHeight: 345,
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'bienvenue-shop',
    title: 'Bienvenue-Shop',
    category: 'E-commerce / Gestion de boutique',
    filterGroup: 'web',
    status: 'Application développée',
    shortDescription:
      'Solution e-commerce couplée à la gestion d’une boutique physique pour unifier catalogue en ligne, ventes en magasin et suivi des stocks.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Catalogue de produits',
      'Gestion des commandes',
      'Gestion des stocks',
      'Administration de la boutique',
      'Gestion des ventes physiques',
      'Gestion des produits et variantes',
      'Suivi des opérations commerciales',
    ],
    details: {
      context:
        'Les commerces souhaitant vendre en ligne tout en conservant leur point de vente physique doivent garder leurs stocks et commandes synchronisés.',
      problem:
        'Gérer séparément les ventes en boutique et les commandes en ligne génère des écarts d’inventaire et un suivi commercial morcelé.',
      solution:
        'Mise en place d’une plateforme unifiée regroupant vitrine e-commerce, gestion des variantes de produits, suivi des commandes et enregistrement des ventes physiques.',
      architecture:
        'Interface React connectée à un backend Node.js / Express.js et une base MongoDB adaptée aux catalogues de produits avec variantes.',
    },
    image: `${BASE}images/projects/bienvenue-shop.webp`,
    imageWidth: 346,
    imageHeight: 297,
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'guineetache',
    title: 'GuinéeTâche',
    category: 'Productivité / Gestion de projets',
    filterGroup: 'web',
    status: 'Application Web Full Stack',
    shortDescription:
      'Application de gestion des tâches et d’organisation du travail permettant de piloter projets et activités quotidiennes sur un tableau de bord sécurisé.',
    technologies: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    features: [
      'Création et suivi des tâches',
      'Organisation des projets',
      'Gestion des statuts',
      'Organisation Kanban',
      'Authentification',
      'Gestion des utilisateurs',
    ],
    details: {
      context:
        'Outil de productivité pensé pour structurer le travail individuel et collaboratif autour de projets et d’échéances claires.',
      problem:
        'Le suivi des tâches réparties entre plusieurs projets devient vite confus sans vue structurée par statuts et espaces sécurisés.',
      solution:
        'Conception d’un tableau de bord réactif intégrant authentification sécurisée, organisation des projets, vues Kanban et suivi d’avancement.',
      architecture:
        'SPA React + Vite communicant avec une API REST Node.js / Express.js sécurisée par jetons JWT et persistée sur MongoDB.',
    },
    image: `${BASE}images/projects/guineetache.webp`,
    imageWidth: 314,
    imageHeight: 297,
    githubUrl: '',
    demoUrl: '',
  },
  {
    id: 'transitgn',
    title: 'TransitGN',
    category: 'Transport / Réservation en ligne',
    filterGroup: 'mobile',
    status: 'Application développée',
    shortDescription:
      'Plateforme de gestion du transport et de réservation de billets en Guinée permettant le suivi des lignes, la consultation des horaires et la réservation en ligne.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    features: [
      'Réservation de billets en ligne',
      'Suivi des lignes de transport',
      'Consultation des horaires',
      'Gestion des trajets et passagers',
    ],
    details: {
      context:
        'Projet dédié à la mobilité et au transport en Guinée pour faciliter l’organisation des déplacements et la réservation de trajets.',
      problem:
        'Le manque d’information centralisée sur les lignes, les horaires et les réservations complique l’organisation des voyages.',
      solution:
        'Conception d’une interface claire permettant de consulter les lignes et horaires et d’effectuer des réservations en ligne.',
      architecture:
        'Frontend structuré en HTML, CSS et JavaScript relié à une base de données relationnelle MySQL pour le suivi des trajets et réservations.',
    },
    image: `${BASE}images/projects/transitgn.webp`,
    imageWidth: 333,
    imageHeight: 298,
    githubUrl: '',
    demoUrl: '',
  },
];

/**
 * Projet complémentaire présenté séparément des réalisations principales.
 */
export const complementaryProject = {
  id: 'gestion-scolaire',
  title: 'Solution numérique pour établissement scolaire',
  category: 'EdTech / Gestion scolaire',
  status: 'Projet en conception',
  description:
    'Réflexion et conception en cours autour d’une solution numérique dédiée à l’organisation et au suivi d’un établissement scolaire.',
  note:
    'En phase d’analyse fonctionnelle et de modélisation — aucune fonctionnalité terminée ni démonstration publiée à ce stade.',
};

export const projectFilters = [
  { id: 'all', label: 'Tous' },
  { id: 'saas', label: 'SaaS / POS' },
  { id: 'web', label: 'Web & Plateformes' },
  { id: 'mobile', label: 'Transport & Mobile' },
];
