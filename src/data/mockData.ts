export const stats = [
  {
    id: 'occupation',
    label: 'Taux d occupation',
    value: '94,2%',
    change: '+3,1%',
    trend: 'up' as const,
    color: '#40E0D0',
  },
  {
    id: 'revenus',
    label: 'Revenus mensuels',
    value: '128 450 €',
    change: '+12,4%',
    trend: 'up' as const,
    color: '#007BFF',
  },
  {
    id: 'biens',
    label: 'Biens actifs',
    value: '247',
    change: '+8',
    trend: 'up' as const,
    color: '#7B1FA2',
  },
  {
    id: 'tickets',
    label: 'Tickets ouverts',
    value: '18',
    change: '-5',
    trend: 'down' as const,
    color: '#00C9FF',
  },
];

export const occupancyData = [
  { mois: 'Jan', taux: 87 },
  { mois: 'Fev', taux: 89 },
  { mois: 'Mar', taux: 91 },
  { mois: 'Avr', taux: 88 },
  { mois: 'Mai', taux: 93 },
  { mois: 'Jun', taux: 94 },
];

export const revenueData = [
  { mois: 'Jan', montant: 98000 },
  { mois: 'Fev', montant: 102000 },
  { mois: 'Mar', montant: 108500 },
  { mois: 'Avr', montant: 105200 },
  { mois: 'Mai', montant: 118300 },
  { mois: 'Jun', montant: 128450 },
];

export const properties = [
  {
    id: 1,
    nom: 'Residence Les Cedres',
    type: 'Appartement',
    statut: 'Occupe',
    loyer: '1 250 €',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    nom: 'Villa Horizon',
    type: 'Maison',
    statut: 'Disponible',
    loyer: '2 100 €',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    nom: 'Bureaux Le Capitole',
    type: 'Commercial',
    statut: 'Occupe',
    loyer: '4 800 €',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    nom: 'Studio Montmartre',
    type: 'Studio',
    statut: 'Maintenance',
    loyer: '780 €',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef1d93688?w=400&h=300&fit=crop',
  },
];

export const activities = [
  {
    id: 1,
    action: 'Nouveau bail signe',
    detail: 'Appartement T3 - Residence Les Cedres',
    time: 'Il y a 12 min',
    type: 'success',
  },
  {
    id: 2,
    action: 'Paiement recu',
    detail: 'Villa Horizon - 2 100 €',
    time: 'Il y a 45 min',
    type: 'payment',
  },
  {
    id: 3,
    action: 'Ticket maintenance',
    detail: 'Fuite eau - Studio Montmartre',
    time: 'Il y a 2 h',
    type: 'warning',
  },
  {
    id: 4,
    action: 'Migration module',
    detail: 'Comptabilite migre vers React',
    time: 'Il y a 5 h',
    type: 'migration',
  },
  {
    id: 5,
    action: 'Rapport genere',
    detail: 'Bilan trimestriel Q2 2026',
    time: 'Hier',
    type: 'report',
  },
];

export const navItems = [
  { id: 'overview', label: 'Vue generale' },
  { id: 'properties', label: 'Biens' },
  { id: 'analytics', label: 'Analytique' },
  { id: 'activity', label: 'Activite' },
];

export const migrationSteps = [
  { label: 'Analyse WinDev', progress: 100 },
  { label: 'UI React', progress: 78 },
  { label: 'Services Node.js', progress: 62 },
  { label: 'Tests et deploiement', progress: 35 },
];
