export const navLinks = [
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Tableau de bord', href: '#dashboard' },
  { label: 'Application mobile', href: '#mobile' },
  { label: 'Tarifs', href: '#tarifs' },
];

export const features = [
  {
    id: 1,
    title: 'Authentification sécurisée',
    description:
      'Inscription et connexion fluides avec OAuth2, gestion de profils personnalisés et protection avancée des données.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
    gradient: 'from-[#007BFF] to-[#40E0D0]',
  },
  {
    id: 2,
    title: 'Tableau de bord intelligent',
    description:
      'Accédez instantanément à vos indicateurs clés, vos activités récentes et vos outils préférés depuis un espace unifié.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    gradient: 'from-[#7B1FA2] to-[#007BFF]',
  },
  {
    id: 3,
    title: 'Notifications push en temps réel',
    description:
      'Restez informé des mises à jour importantes, alertes et événements directement sur web et mobile.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e897e32f?w=800&q=80',
    gradient: 'from-[#40E0D0] to-[#92FE9D]',
  },
];

export const stats = [
  { value: '50K+', label: 'Utilisateurs actifs' },
  { value: '99.9%', label: 'Disponibilité' },
  { value: '2M+', label: 'Notifications envoyées' },
  { value: '4.9/5', label: 'Satisfaction client' },
];

export const dashboardMetrics = [
  { label: 'Sessions actives', value: 2847, change: '+12%', color: '#007BFF' },
  { label: 'Nouveaux profils', value: 342, change: '+28%', color: '#7B1FA2' },
  { label: 'Taux de rétention', value: 94, change: '+5%', color: '#40E0D0', suffix: '%' },
  { label: 'Revenus mensuels', value: 48, change: '+18%', color: '#92FE9D', prefix: '€', suffix: 'K' },
];

export const chartData = [65, 78, 52, 89, 72, 95, 88, 102, 97, 115, 108, 128];

export const pricingPlans = [
  {
    name: 'Starter',
    price: '0',
    period: 'Gratuit',
    features: ['Profil utilisateur', 'Tableau de bord basique', '5 notifications / jour'],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '29',
    period: '/ mois',
    features: ['Tout Starter', 'Analytics avancés', 'Notifications illimitées', 'Support prioritaire'],
    highlighted: true,
  },
  {
    name: 'Entreprise',
    price: '99',
    period: '/ mois',
    features: ['Tout Pro', 'OAuth2 personnalisé', 'API dédiée', 'Gestion multi-utilisateurs'],
    highlighted: false,
  },
];

export const footerLinks = {
  produit: ['Fonctionnalités', 'Tarifs', 'Intégrations', 'Roadmap'],
  entreprise: ['À propos', 'Carrières', 'Blog', 'Presse'],
  legal: ['Mentions légales', 'Confidentialité', 'CGU', 'Cookies'],
};

export const socialLinks = [
  { name: 'LinkedIn', href: '#' },
  { name: 'Twitter', href: '#' },
  { name: 'GitHub', href: '#' },
  { name: 'YouTube', href: '#' },
];
