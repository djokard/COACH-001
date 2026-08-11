export const INITIAL_TIERS = [
  {
    id: 'freemium',
    name: 'Freemium',
    price: 0,
    maxClients: 5,
    features: [
      'Jusqu\'à 5 clients actifs',
      'Gestion manuelle des paiements',
      'Planning & Séances simples',
      'Fiches clients basiques'
    ],
    recommended: false
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 5000,
    maxClients: 15,
    features: [
      'Jusqu\'à 15 clients actifs',
      'Suivi automatique des échéances',
      'Relances WhatsApp automatiques (J+1, J+3, J+7)',
      'Génération de reçus & factures PDF',
      'Rappels de séance la veille'
    ],
    recommended: true
  },
  {
    id: 'medium',
    name: 'Medium',
    price: 10000,
    maxClients: 30,
    features: [
      'Jusqu\'à 30 clients actifs',
      'Toutes les options Starter',
      'Séances récurrentes (hebdo, bi-hebdo)',
      'Rapports mensuels de revenus',
      'Suivi de progression client & graphiques'
    ],
    recommended: false
  },
  {
    id: 'full',
    name: 'Full',
    price: 20000,
    maxClients: 9999, // Illimité
    features: [
      'Clients illimités',
      'Toutes les options Medium',
      'Statistiques avancées & Rétention',
      'Exportation CSV / Excel des données',
      'Support prioritaire 7j/7'
    ],
    recommended: false
  }
];

export const INITIAL_ADMIN_CONFIG = {
  referralDiscountAmount: 2500, // FCFA de réduction par filleul payant
  referralType: 'fixe', // 'fixe' ou 'pourcentage'
  referralPercent: 20,
  whatsappTemplates: {
    overdue_j1: "Bonjour {client_name}, sauf erreur de ma part, votre règlement de {amount} FCFA pour votre coaching est arrivé à échéance hier. Merci de bien vouloir effectuer le règlement.",
    overdue_j3: "Hello {client_name}, petit rappel amical pour la relance de coaching ({amount} FCFA). Merci de valider votre paiement dès que possible !",
    overdue_j7: "Bonjour {client_name}, votre accès aux séances de coaching est suspendu suite au retard de paiement ({amount} FCFA). Merci de nous contacter d'urgence.",
    reminder_session: "Bonjour {client_name}, rappel de votre séance de coaching prévue demain à {time} à {location} !"
  },
  systemMessages: {
    welcome: "Bienvenue sur CoachCM ! Gérez vos clients sportifs et développez votre activité.",
    blockLimit: "⚠️ Seuil de clients atteint ! Votre palier actuel ({tier}) est limité à {limit} clients actifs. Passez au palier supérieur pour ajouter d'autres clients ou passez un client en inactif.",
    celebration: "🎉 Félicitations ! Votre premier client et votre première séance ont été enregistrés !",
  }
};

export const INITIAL_COACH = {
  id: 'c1',
  name: 'Coach Yannick Ngana',
  phone: '+237 6 99 12 34 56',
  email: 'yannick.ngana@coachcm.cm',
  city: 'Yaoundé',
  specialties: 'Musculation, Perte de poids, Préparation physique',
  tierId: 'freemium',
  referralCode: 'YANNICK237',
  referredBy: null,
  accumulatedDiscounts: 0,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
};

export const INITIAL_CLIENTS = [
  {
    id: 'cli-1',
    name: 'Marc Etoundi',
    phone: '+237 6 77 11 22 33',
    status: 'actif',
    objective: 'Prise de masse musculaire',
    initialWeight: 72,
    currentWeight: 76,
    targetWeight: 80,
    notes: 'Très motivé, disponible le matin au Stade Ahmadou Ahidjo.',
    createdAt: '2026-06-01',
    progressHistory: [
      { date: '2026-06-01', weight: 72, perfScore: 60 },
      { date: '2026-07-01', weight: 74, perfScore: 75 },
      { date: '2026-08-01', weight: 76, perfScore: 88 }
    ]
  },
  {
    id: 'cli-2',
    name: 'Carine Mbida',
    phone: '+237 6 99 44 55 66',
    status: 'actif',
    objective: 'Perte de poids & Tonification',
    initialWeight: 85,
    currentWeight: 79,
    targetWeight: 70,
    notes: 'Séances à domicile à Bastos. Attention aux genoux.',
    createdAt: '2026-06-10',
    progressHistory: [
      { date: '2026-06-10', weight: 85, perfScore: 50 },
      { date: '2026-07-10', weight: 82, perfScore: 65 },
      { date: '2026-08-05', weight: 79, perfScore: 80 }
    ]
  },
  {
    id: 'cli-3',
    name: 'Ibrahim Bello',
    phone: '+237 6 55 88 99 00',
    status: 'actif',
    objective: 'Remise en forme cardio',
    initialWeight: 90,
    currentWeight: 87,
    targetWeight: 82,
    notes: 'Séances au Parcours Vita de Douala.',
    createdAt: '2026-06-15',
    progressHistory: [
      { date: '2026-06-15', weight: 90, perfScore: 40 },
      { date: '2026-07-15', weight: 88, perfScore: 58 },
      { date: '2026-08-02', weight: 87, perfScore: 70 }
    ]
  },
  {
    id: 'cli-4',
    name: 'Vanessa Atangana',
    phone: '+237 6 91 22 33 44',
    status: 'actif',
    objective: 'Marathon & Endurance',
    initialWeight: 58,
    currentWeight: 56,
    targetWeight: 55,
    notes: 'Entraînement outdoor et vélo d\'appartement.',
    createdAt: '2026-07-01',
    progressHistory: [
      { date: '2026-07-01', weight: 58, perfScore: 70 },
      { date: '2026-08-01', weight: 56, perfScore: 85 }
    ]
  },
  {
    id: 'cli-5',
    name: 'Samuel Ekwalla',
    phone: '+237 6 70 55 66 77',
    status: 'actif',
    objective: 'Préparation physique Basket',
    initialWeight: 88,
    currentWeight: 86,
    targetWeight: 85,
    notes: 'Abonnement mensuel pack 12 séances.',
    createdAt: '2026-07-05',
    progressHistory: [
      { date: '2026-07-05', weight: 88, perfScore: 65 },
      { date: '2026-08-05', weight: 86, perfScore: 82 }
    ]
  },
  {
    id: 'cli-6',
    name: 'Patricia Bella',
    phone: '+237 6 94 88 77 66',
    status: 'inactif',
    objective: 'Remise en forme douce',
    initialWeight: 68,
    currentWeight: 68,
    targetWeight: 62,
    notes: 'Suspendu temporairement pour déplacement pro.',
    createdAt: '2026-05-10',
    progressHistory: []
  }
];

export const INITIAL_SESSIONS = [
  {
    id: 'sess-1',
    clientId: 'cli-1',
    clientName: 'Marc Etoundi',
    date: '2026-08-11',
    time: '17:00',
    duration: 60,
    location: 'Stade Ahmadou Ahidjo, Yaoundé',
    status: 'planifiee',
    recurrence: 'aucune',
    note: 'Focus Pectoraux & Triceps'
  },
  {
    id: 'sess-2',
    clientId: 'cli-2',
    clientName: 'Carine Mbida',
    date: '2026-08-11',
    time: '18:30',
    duration: 45,
    location: 'Résidence Bastos, Yaoundé',
    status: 'planifiee',
    recurrence: 'hebdo',
    note: 'HIIT Cardio & Abs'
  },
  {
    id: 'sess-3',
    clientId: 'cli-3',
    clientName: 'Ibrahim Bello',
    date: '2026-08-12',
    time: '07:00',
    duration: 60,
    location: 'Parcours Vita, Douala',
    status: 'planifiee',
    recurrence: 'aucune',
    note: 'Course à pied & Renforcement'
  },
  {
    id: 'sess-4',
    clientId: 'cli-4',
    clientName: 'Vanessa Atangana',
    date: '2026-08-10',
    time: '16:00',
    duration: 60,
    location: 'Omnisport, Yaoundé',
    status: 'effectuee',
    recurrence: 'aucune',
    note: 'Sprint & VMA'
  },
  {
    id: 'sess-5',
    clientId: 'cli-5',
    clientName: 'Samuel Ekwalla',
    date: '2026-08-09',
    time: '08:00',
    duration: 90,
    location: 'Terrain de Basket Bonapriso',
    status: 'absence_client',
    recurrence: 'bi-hebdo',
    note: 'Client excusé pour raison de santé'
  }
];

export const INITIAL_PAYMENTS = [
  {
    id: 'pay-1',
    clientId: 'cli-1',
    clientName: 'Marc Etoundi',
    amount: 25000,
    dueDate: '2026-08-01',
    status: 'paye',
    mode: 'Mobile Money (MTN)',
    paidAt: '2026-08-01',
    type: 'Mensuel'
  },
  {
    id: 'pay-2',
    clientId: 'cli-2',
    clientName: 'Carine Mbida',
    amount: 30000,
    dueDate: '2026-08-05',
    status: 'en_retard',
    mode: 'En attente',
    paidAt: null,
    type: 'Mensuel'
  },
  {
    id: 'pay-3',
    clientId: 'cli-3',
    clientName: 'Ibrahim Bello',
    amount: 20000,
    dueDate: '2026-08-15',
    status: 'en_attente',
    mode: 'Espèces',
    paidAt: null,
    type: 'Pack 8 séances'
  },
  {
    id: 'pay-4',
    clientId: 'cli-4',
    clientName: 'Vanessa Atangana',
    amount: 25000,
    dueDate: '2026-07-28',
    status: 'paye',
    mode: 'Orange Money',
    paidAt: '2026-07-28',
    type: 'Mensuel'
  }
];

export const INITIAL_INVOICES = [
  {
    id: 'INV-2026-001',
    clientId: 'cli-1',
    clientName: 'Marc Etoundi',
    amount: 25000,
    date: '2026-08-01',
    description: 'Forfait Coaching Musculation — Mois d\'Août 2026',
    status: 'Payée',
    pdfGenerated: true
  },
  {
    id: 'INV-2026-002',
    clientId: 'cli-4',
    clientName: 'Vanessa Atangana',
    amount: 25000,
    date: '2026-07-28',
    description: 'Forfait Coaching Endurance — Mois de Juillet 2026',
    status: 'Payée',
    pdfGenerated: true
  }
];

export const INITIAL_REFERRALS = [
  {
    id: 'ref-1',
    referredCoachName: 'Coach Sandra Fotso',
    phone: '+237 6 95 11 22 33',
    dateJoined: '2026-07-12',
    status: 'converti', // inscrit | converti
    earnedDiscount: 2500,
    applied: false
  },
  {
    id: 'ref-2',
    referredCoachName: 'Coach Eric Kamga',
    phone: '+237 6 77 44 99 11',
    dateJoined: '2026-08-02',
    status: 'inscrit',
    earnedDiscount: 0,
    applied: false
  }
];

export const INITIAL_ALL_COACHES = [
  {
    id: 'c1',
    name: 'Coach Yannick Ngana',
    phone: '+237 6 99 12 34 56',
    city: 'Yaoundé',
    tierId: 'freemium',
    activeClientsCount: 5,
    mrrContribution: 0,
    status: 'actif',
    joinedAt: '2026-05-15',
    referralCount: 2
  },
  {
    id: 'c2',
    name: 'Coach Sandra Fotso',
    phone: '+237 6 95 11 22 33',
    city: 'Douala',
    tierId: 'starter',
    activeClientsCount: 12,
    mrrContribution: 5000,
    status: 'actif',
    joinedAt: '2026-07-12',
    referralCount: 0
  },
  {
    id: 'c3',
    name: 'Coach Martial Tchamba',
    phone: '+237 6 90 33 22 11',
    city: 'Bafoussam',
    tierId: 'medium',
    activeClientsCount: 24,
    mrrContribution: 10000,
    status: 'actif',
    joinedAt: '2026-04-10',
    referralCount: 5
  },
  {
    id: 'c4',
    name: 'Coach Christian Kengne',
    phone: '+237 6 71 88 99 00',
    city: 'Yaoundé',
    tierId: 'full',
    activeClientsCount: 48,
    mrrContribution: 20000,
    status: 'actif',
    joinedAt: '2026-03-01',
    referralCount: 8
  }
];
