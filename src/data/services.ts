export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  price: string;
  rating: number;
  duration: string;
  category: string;
}

export const services: Service[] = [
  {
    id: '1',
    title: 'Ménage Premium',
    description: 'Service de nettoyage complet avec produits écologiques et matériel haut de gamme pour un résultat impeccable.',
    icon: '🧹',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    price: 'À partir de 45€/h',
    rating: 4.8,
    duration: '2-3h',
    category: 'Ménage'
  },
  {
    id: '2',
    title: 'Jardinage Luxe',
    description: 'Entretien complet de votre jardin par des paysagistes expérimentés avec une attention aux détails.',
    icon: '🌿',
    image: 'https://images.unsplash.com/photo-1542401886-65d6c61db217?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    price: 'À partir de 60€/h',
    rating: 4.7,
    duration: '3-4h',
    category: 'Jardinage'
  },
  {
    id: '3',
    title: 'Chef à Domicile',
    description: 'Expérience gastronomique unique avec un chef étoilé qui prépare un menu personnalisé dans votre cuisine.',
    icon: '👨‍🍳',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    price: 'À partir de 150€/repas',
    rating: 4.9,
    duration: '3-5h',
    category: 'Gastronomie'
  },
  {
    id: '4',
    title: 'Massage Relaxant',
    description: 'Massage thérapeutique professionnel à domicile avec huiles essentielles et techniques de relaxation avancées.',
    icon: '💆‍♀️',
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    price: 'À partir de 90€/h',
    rating: 4.9,
    duration: '1-2h',
    category: 'Bien-être'
  },
  {
    id: '5',
    title: 'Coach Sportif',
    description: 'Séances personnalisées avec un coach diplômé qui adapte les exercices à vos objectifs et votre condition physique.',
    icon: '🏋️‍♀️',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    price: 'À partir de 70€/h',
    rating: 4.6,
    duration: '1h',
    category: 'Fitness'
  },
  {
    id: '6',
    title: 'Coiffeur VIP',
    description: 'Service de coiffure de luxe à domicile avec les dernières techniques et produits haut de gamme.',
    icon: '💇‍♀️',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    price: 'À partir de 80€',
    rating: 4.7,
    duration: '1-2h',
    category: 'Beauté'
  }
];

export const categories = [
  { id: '1', name: 'Tous', icon: '✨' },
  { id: '2', name: 'Ménage', icon: '🧹' },
  { id: '3', name: 'Jardinage', icon: '🌿' },
  { id: '4', name: 'Gastronomie', icon: '👨‍🍳' },
  { id: '5', name: 'Bien-être', icon: '💆‍♀️' },
  { id: '6', name: 'Fitness', icon: '🏋️‍♀️' },
  { id: '7', name: 'Beauté', icon: '💇‍♀️' }
];
