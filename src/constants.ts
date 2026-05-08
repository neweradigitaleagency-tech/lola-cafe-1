import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'SNNPR Héritage',
    price: 4500,
    description: 'Un café filtre délicat avec des notes de jasmin, de bergamote et une finale citrique éclatante.',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1544145945-f904253db0ad?auto=format&fit=crop&q=80&w=800',
    tags: ['spécial-chef'],
    ingredients: ['Grains d\'Éthiopie d\'origine unique', 'Eau filtrée à 92°C']
  },
  {
    id: '2',
    name: 'Cortado Brume de Lavande',
    price: 3500,
    description: 'Double dose d\'espresso Sidamo infusé à la lavande biologique de Provence et lait soyeux.',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1572286258217-48f07011936c?auto=format&fit=crop&q=80&w=800',
    tags: ['végétarien'],
    ingredients: ['Espresso', 'Lait vapeur', 'Sirop de lavande', 'Lavande séchée']
  },
  {
    id: '3',
    name: 'Bénédictine à la Truffe',
    price: 15000,
    description: 'Œufs biologiques pochés, hollandaise à la truffe noire, champignons sauvages, brioche toastée.',
    category: 'brunch',
    image: 'https://images.unsplash.com/photo-1600335895229-6e75511892c8?auto=format&fit=crop&q=80&w=800',
    tags: ['spécial-chef'],
    ingredients: ['Œufs Bio', 'Truffe Noire', 'Sauce Hollandaise', 'Champignons', 'Brioche']
  },
  {
    id: '4',
    name: 'Risotto au Safran et Or',
    price: 20000,
    description: 'Riz Acquerello, safran de Perse, feuille d\'or 24 carats, écume de parmesan affiné.',
    category: 'specials',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800',
    tags: ['spécial-chef', 'végétarien'],
    ingredients: ['Riz Acquerello', 'Safran', 'Feuille d\'Or', 'Parmesan']
  },
  {
    id: '5',
    name: 'Tarte Minuit Velours',
    price: 9000,
    description: 'Ganache au chocolat noir 70%, croûte au charbon actif, argent comestible.',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1509482560494-4126f8225994?auto=format&fit=crop&q=80&w=800',
    tags: ['végétarien'],
    ingredients: ['Chocolat Noir', 'Charbon', 'Crème', 'Feuille d\'Argent']
  },
  {
    id: '6',
    name: 'Gin Tonic du Botaniste',
    price: 12000,
    description: 'Gin signature, tonic maison, botaniques de saison, baies de genièvre.',
    category: 'cocktails',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=800',
    tags: ['végan'],
    ingredients: ['Gin', 'Tonic Maison', 'Botaniques', 'Genièvre']
  }
];

export const GALLERY_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1550966841-3ee71448744c?auto=format&fit=crop&q=80&w=1200', category: 'atmosphère', title: 'Le Salon Atoll' },
  { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200', category: 'intérieurs', title: 'Dîner Minimaliste' },
  { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200', category: 'gastronomie', title: 'Dressage Artisanal' },
  { url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200', category: 'cocktails', title: 'Le Laboratoire Liquide' },
  { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1200', category: 'café', title: 'Rituel du Matin' },
  { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200', category: 'instants', title: 'L\'Heure Dorée' },
];
