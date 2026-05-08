export type Page = 'home' | 'menu' | 'reservation' | 'gallery' | 'about' | 'contact';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'breakfast' | 'brunch' | 'desserts' | 'drinks' | 'cocktails' | 'vegan' | 'specials';
  image: string;
  tags?: string[]; // e.g. ['spicy', 'vegetarian', 'chef-special']
  ingredients?: string[];
}


