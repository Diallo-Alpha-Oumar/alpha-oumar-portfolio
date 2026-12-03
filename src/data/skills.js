/**
 * Indicateurs personnels de progression pour les quatre langages principaux.
 * Modifiables librement (0 à 100) selon votre évolution — il ne s'agit pas de scores de tests officiels.
 */
export const programmingLanguages = [
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 80,
    context: 'Applications web complètes (ES6+, React, Next.js, Node.js, Express)',
  },
  {
    id: 'dart',
    name: 'Dart',
    level: 70,
    context: 'Développement mobile multiplateforme avec Flutter',
  },
  {
    id: 'python',
    name: 'Python',
    level: 65,
    context: 'Algorithmique, scripts et bases de traitement de données',
  },
  {
    id: 'c',
    name: 'C',
    level: 60,
    context: 'Programmation structurée, gestion mémoire et algorithmique',
  },
];

/**
 * Compétences techniques organisées par domaine (sans pourcentages artificiels).
 */
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    items: ['React', 'Next.js', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'API REST', 'Authentification JWT'],
  },
  {
    id: 'mobile',
    title: 'Développement mobile',
    icon: 'smartphone',
    items: ['Flutter', 'Dart'],
  },
  {
    id: 'databases',
    title: 'Bases de données',
    icon: 'database',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Microsoft Access'],
  },
  {
    id: 'tools',
    title: 'Outils',
    icon: 'wrench',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Cursor AI',
      'Antigravity',
      'Canva',
      'Microsoft Office',
    ],
  },
];
