export const courses = [
  {
    id: 1,
    slug: "fondamentaux-gestion-projet",
    titre: "Fondamentaux de la Gestion de Projet",
    description: "Maîtrisez les bases essentielles de la gestion de projet : planification, budgétisation, gestion des risques et communication avec les parties prenantes.",
    descriptionCourte: "Apprenez les bases indispensables pour gérer vos projets avec succès.",
    prix: 149,
    duree: "12h",
    niveau: "Débutant",
    categorie: "Fondamentaux",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80",
    instructeur: {
      nom: "Marie Dupont",
      titre: "PMP Certified, 15 ans d'expérience",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    noteGlobale: 4.8,
    nombreInscrits: 1240,
    modules: [
      {
        id: 1,
        titre: "Introduction à la gestion de projet",
        type: "video",
        duree: "45 min",
        description: "Comprendre ce qu'est un projet et le rôle du chef de projet.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: true
      },
      {
        id: 2,
        titre: "Les 5 phases du cycle de vie d'un projet",
        type: "video",
        duree: "1h 10 min",
        description: "Initiation, planification, exécution, surveillance et clôture.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      },
      {
        id: 3,
        titre: "La charte de projet",
        type: "article",
        duree: "20 min",
        description: "Comment rédiger une charte de projet efficace.",
        contenu: "La charte de projet est le document fondateur qui autorise officiellement le démarrage d'un projet...",
        gratuit: false
      },
      {
        id: 4,
        titre: "Définir le périmètre du projet",
        type: "video",
        duree: "55 min",
        description: "Techniques pour définir et gérer le périmètre.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      },
      {
        id: 5,
        titre: "Planification et estimation",
        type: "video",
        duree: "1h 20 min",
        description: "Créer un planning réaliste et estimer les ressources.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      },
      {
        id: 6,
        titre: "Gestion des risques",
        type: "article",
        duree: "30 min",
        description: "Identifier, analyser et mitiger les risques projet.",
        contenu: "La gestion des risques est l'une des compétences clés d'un chef de projet...",
        gratuit: false
      }
    ],
    objectifs: [
      "Comprendre le cycle de vie d'un projet",
      "Créer et gérer un planning de projet",
      "Gérer les risques et les parties prenantes",
      "Maîtriser les outils de base du chef de projet",
      "Communiquer efficacement avec votre équipe"
    ],
    prerequis: ["Aucun prérequis", "Accessible à tous les niveaux"]
  },
  {
    id: 2,
    slug: "methode-agile-scrum",
    titre: "Méthode Agile & Scrum",
    description: "Découvrez les méthodes agiles et le framework Scrum pour livrer des projets de manière itérative, flexible et centrée sur la valeur client.",
    descriptionCourte: "Devenez expert en Agile et Scrum pour des projets plus efficaces.",
    prix: 199,
    duree: "18h",
    niveau: "Intermédiaire",
    categorie: "Agile",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    instructeur: {
      nom: "Thomas Bernard",
      titre: "Scrum Master certifié, Coach Agile",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    noteGlobale: 4.9,
    nombreInscrits: 2150,
    modules: [
      {
        id: 1,
        titre: "Le manifeste Agile",
        type: "video",
        duree: "40 min",
        description: "Les 12 principes fondamentaux de l'agilité.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: true
      },
      {
        id: 2,
        titre: "Introduction à Scrum",
        type: "video",
        duree: "1h 05 min",
        description: "Rôles, cérémonies et artefacts Scrum.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: true
      },
      {
        id: 3,
        titre: "Le Product Backlog",
        type: "article",
        duree: "25 min",
        description: "Créer et prioriser un backlog produit.",
        contenu: "Le Product Backlog est la liste ordonnée de tout ce qui pourrait être nécessaire dans le produit...",
        gratuit: false
      },
      {
        id: 4,
        titre: "Le Sprint Planning",
        type: "video",
        duree: "1h 30 min",
        description: "Planifier un sprint efficacement.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      },
      {
        id: 5,
        titre: "Les cérémonies Scrum",
        type: "video",
        duree: "2h",
        description: "Daily, Review et Retrospective en pratique.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      }
    ],
    objectifs: [
      "Comprendre et appliquer le manifeste Agile",
      "Maîtriser le framework Scrum complet",
      "Jouer le rôle de Scrum Master ou Product Owner",
      "Animer les cérémonies Scrum",
      "Mesurer la vélocité et améliorer continuellement"
    ],
    prerequis: ["Bases en gestion de projet recommandées", "Expérience en équipe souhaitée"]
  },
  {
    id: 3,
    slug: "gestion-budget-projet",
    titre: "Gestion Financière de Projet",
    description: "Apprenez à budgétiser, suivre et contrôler les coûts de vos projets. Maîtrisez les indicateurs financiers et la valeur acquise (EVM).",
    descriptionCourte: "Contrôlez vos budgets et maximisez la rentabilité de vos projets.",
    prix: 179,
    duree: "10h",
    niveau: "Intermédiaire",
    categorie: "Finance",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    instructeur: {
      nom: "Sophie Martin",
      titre: "Directrice Financière & Coach Projet",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    noteGlobale: 4.7,
    nombreInscrits: 890,
    modules: [
      {
        id: 1,
        titre: "Élaborer un budget de projet",
        type: "video",
        duree: "1h",
        description: "Méthodes d'estimation et de budgétisation.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: true
      },
      {
        id: 2,
        titre: "Suivi des coûts et écarts",
        type: "video",
        duree: "1h 15 min",
        description: "Analyser les écarts et prendre des décisions.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      },
      {
        id: 3,
        titre: "La méthode de la valeur acquise (EVM)",
        type: "article",
        duree: "35 min",
        description: "Indicateurs CPI, SPI, EAC en détail.",
        contenu: "La méthode de la valeur acquise (Earned Value Management) est une technique puissante...",
        gratuit: false
      }
    ],
    objectifs: [
      "Construire un budget de projet complet",
      "Suivre les dépenses en temps réel",
      "Appliquer la méthode EVM",
      "Anticiper les dépassements budgétaires",
      "Produire des rapports financiers clairs"
    ],
    prerequis: ["Notions de base en comptabilité", "Expérience en gestion de projet"]
  },
  {
    id: 4,
    slug: "leadership-chef-projet",
    titre: "Leadership & Management d'Équipe",
    description: "Développez vos compétences de leadership pour motiver, engager et faire performer votre équipe projet dans toutes les situations.",
    descriptionCourte: "Devenez le leader que votre équipe mérite.",
    prix: 229,
    duree: "15h",
    niveau: "Avancé",
    categorie: "Leadership",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    instructeur: {
      nom: "Jean-Pierre Moreau",
      titre: "Executive Coach, Ancien DG",
      avatar: "https://randomuser.me/api/portraits/men/55.jpg"
    },
    noteGlobale: 4.9,
    nombreInscrits: 1680,
    modules: [
      {
        id: 1,
        titre: "Les styles de leadership",
        type: "video",
        duree: "50 min",
        description: "Situationnel, transformationnel, serviteur...",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: true
      },
      {
        id: 2,
        titre: "Motivation et engagement",
        type: "video",
        duree: "1h 20 min",
        description: "Théories de la motivation et outils pratiques.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      },
      {
        id: 3,
        titre: "Gestion des conflits",
        type: "article",
        duree: "40 min",
        description: "Techniques de résolution de conflits.",
        contenu: "Les conflits sont inévitables dans tout projet. La clé est de les gérer constructivement...",
        gratuit: false
      }
    ],
    objectifs: [
      "Identifier et développer votre style de leadership",
      "Motiver et fédérer votre équipe autour d'une vision",
      "Gérer les conflits avec intelligence émotionnelle",
      "Donner et recevoir du feedback efficacement",
      "Prendre des décisions sous pression"
    ],
    prerequis: ["Expérience en gestion de projet", "Avoir managé une équipe est un plus"]
  },
  {
    id: 5,
    slug: "outils-numeriques-projet",
    titre: "Outils Numériques du Chef de Projet",
    description: "Maîtrisez les meilleurs outils : MS Project, Jira, Trello, Asana, Monday.com et les suites collaboratives pour une gestion optimale.",
    descriptionCourte: "Maîtrisez les outils qui font la différence au quotidien.",
    prix: 159,
    duree: "14h",
    niveau: "Débutant",
    categorie: "Outils",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    instructeur: {
      nom: "Camille Rousseau",
      titre: "Consultante en transformation digitale",
      avatar: "https://randomuser.me/api/portraits/women/22.jpg"
    },
    noteGlobale: 4.6,
    nombreInscrits: 3200,
    modules: [
      {
        id: 1,
        titre: "Panorama des outils de gestion de projet",
        type: "video",
        duree: "30 min",
        description: "Quel outil choisir selon vos besoins ?",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: true
      },
      {
        id: 2,
        titre: "Maîtriser Trello de A à Z",
        type: "video",
        duree: "2h",
        description: "Tableaux, cartes, automatisations.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      },
      {
        id: 3,
        titre: "Jira pour les équipes Agile",
        type: "video",
        duree: "2h 30 min",
        description: "Backlog, sprints, rapports Jira.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      }
    ],
    objectifs: [
      "Choisir le bon outil selon le contexte",
      "Maîtriser Trello, Asana et Monday.com",
      "Utiliser Jira pour les projets Agile",
      "Collaborer efficacement avec Microsoft Teams",
      "Automatiser les tâches répétitives"
    ],
    prerequis: ["Aucun prérequis technique", "Simple curiosité suffisante"]
  },
  {
    id: 6,
    slug: "preparation-pmp",
    titre: "Préparation à la Certification PMP",
    description: "Préparez-vous efficacement à l'examen PMP (Project Management Professional) avec des exercices pratiques, des examens blancs et des conseils d'experts certifiés.",
    descriptionCourte: "Obtenez la certification PMP reconnue mondialement.",
    prix: 349,
    duree: "40h",
    niveau: "Avancé",
    categorie: "Certification",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
    instructeur: {
      nom: "Alexandre Petit",
      titre: "PMP, PMI-ACP, 20 ans en conseil",
      avatar: "https://randomuser.me/api/portraits/men/77.jpg"
    },
    noteGlobale: 4.9,
    nombreInscrits: 750,
    modules: [
      {
        id: 1,
        titre: "Présentation du PMBOK 7",
        type: "video",
        duree: "1h 30 min",
        description: "Les 12 principes et 8 domaines de performance.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: true
      },
      {
        id: 2,
        titre: "Domaine 1 : Les parties prenantes",
        type: "video",
        duree: "2h",
        description: "Identifier et gérer les parties prenantes.",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        gratuit: false
      },
      {
        id: 3,
        titre: "Examen blanc n°1 (180 questions)",
        type: "article",
        duree: "3h",
        description: "Simulez les conditions réelles d'examen.",
        contenu: "Cet examen blanc reproduit fidèlement les conditions de l'examen PMP...",
        gratuit: false
      }
    ],
    objectifs: [
      "Maîtriser le PMBOK 7e édition",
      "Réussir l'examen PMP du premier coup",
      "Pratiquer avec +500 questions d'examen",
      "Comprendre l'approche hybride (prédictif + agile)",
      "Obtenir les 35 PDU requis"
    ],
    prerequis: [
      "3 ans d'expérience en gestion de projet (bac+4)",
      "35 heures de formation en management de projet"
    ]
  }
];

export const categories = ["Tous", "Fondamentaux", "Agile", "Finance", "Leadership", "Outils", "Certification"];
export const niveaux = ["Tous les niveaux", "Débutant", "Intermédiaire", "Avancé"];
