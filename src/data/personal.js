const BASE = import.meta.env.BASE_URL;

export const personal = {
  monogram: 'AOD',
  fullName: 'Alpha Oumar DIALLO',
  displayName: 'Alpha Oumar Diallo',
  role: 'Développeur Full-Stack Web & Mobile',
  specialization: 'Conception de solutions numériques et applications métier.',
  badge: 'Disponible pour de nouveaux projets',
  typewriterPhrases: [
    'Développeur Full-Stack Web & Mobile',
    'Concepteur de solutions métier',
    'Architecte d’applications web & mobiles',
  ],
  heroSummary:
    'Étudiant en Licence 3 Informatique à l’Université de Labé, je conçois des applications web et mobiles fiables, sécurisées et évolutives pour la gestion commerciale, l’éducation, le commerce électronique et l’organisation.',
  cv: {
    pdfUrl: `${BASE}cv/CV-Alpha-Oumar-Diallo.pdf`,
    fileName: 'CV-Alpha-Oumar-Diallo.pdf',
  },
  images: {
    avatar: `${BASE}images/profile-avatar.jpg`,
    avatarWidth: 500,
    avatarHeight: 500,
    about: `${BASE}images/profile-about.jpg`,
    aboutWidth: 600,
    aboutHeight: 720,
  },
  contact: {
    email: 'aalphaoumar91@gmail.com',
    phone: '+224 622 371 788',
    location: 'Hafia, Labé, Guinée',
    shortLocation: 'Labé, Guinée',
    availability: 'Ouvert aux missions freelance, collaborations & stages',
    responseTime: 'Parlons de votre besoin. Je réponds généralement sous 24 à 48 heures.',
  },
  socials: {
    github: 'https://github.com/Diallo-Alpha-Oumar',
    // Renseignez l'URL complète de votre profil LinkedIn si disponible :
    linkedin: '',
    email: 'mailto:aalphaoumar91@gmail.com',
  },
  about: {
    eyebrow: '01. À propos',
    title: 'Concevoir des solutions métier utiles et durables',
    subtitle: 'Architecture logicielle, rigueur technique et résolution de problèmes concrets',
    lede: 'Je suis étudiant en Licence 3 Informatique à l’Université de Labé et développeur passionné par la conception de solutions numériques.',
    paragraphs: [
      'Je conçois et développe des applications web et mobiles répondant à des besoins concrets : gestion commerciale, éducation, commerce électronique, organisation et automatisation.',
      'Mon approche couvre l’ensemble du cycle technique : structuration de l’architecture frontend et backend, modélisation des bases de données, conception d’API REST sécurisées et mise en place d’interfaces claires orientées utilisateur.',
      'Mon objectif est de transformer des problématiques métier réelles en applications fiables, maintenables et évolutives, pensées pour fonctionner efficacement sur le terrain.',
    ],
    highlights: [
      { label: 'Formation', value: 'Licence 3 Informatique — Université de Labé', icon: 'graduation' },
      { label: 'Localisation', value: 'Hafia, Labé, Guinée', icon: 'location' },
      { label: 'Spécialité', value: 'Applications métier Web & Mobile', icon: 'code' },
      { label: 'Approche', value: 'Frontend, Backend, API & Données', icon: 'layers' },
    ],
  },
  spokenLanguages: [
    {
      name: 'Français',
      level: 'Courant',
      note: 'Rédaction technique, communication professionnelle et documentation',
    },
    {
      name: 'Poular',
      level: 'Langue maternelle / courant',
      note: 'Communication fluide sur le terrain et avec les utilisateurs locaux',
    },
    {
      name: 'Anglais',
      level: 'Intermédiaire',
      note: 'Lecture technique, documentation logicielle et veille technologique',
    },
  ],
  footer: {
    quote:
      '« Transformer des problèmes concrets en applications utiles, sécurisées et évolutives. »',
  },
};
