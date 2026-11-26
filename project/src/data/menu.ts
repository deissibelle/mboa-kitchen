export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'Entrées' | 'Plats' | 'Desserts';
  tag?: string;
}

export const menuItems: MenuItem[] = [
  {
    id: 'ndole',
    name: 'Ndolé Signature',
    description: 'Ragoût traditionnel de feuilles de ndolé, arachides grillées et viande braisée, servi avec des plantains frits.',
    price: '5 500 FCFA',
    image: 'https://images.pexels.com/photos/37648018/pexels-photo-37648018.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'Plats',
    tag: 'Signature',
  },
  {
    id: 'poulet-dg',
    name: 'Poulet DG',
    description: 'Poulet fermier sauté avec bananes plantain mûres, poivrons, carottes et épices douces. Un classique revisitité.',
    price: '6 000 FCFA',
    image: 'https://images.pexels.com/photos/40262791/pexels-photo-40262791.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'Plats',
    tag: 'Populaire',
  },
  {
    id: 'jollof',
    name: 'Riz Jollof au Braisé',
    description: 'Riz mijoté dans une sauce tomate parfumée, accompagné de brochettes de poulet braisé et légumes sautés.',
    price: '4 500 FCFA',
    image: 'https://images.pexels.com/photos/13915043/pexels-photo-13915043.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'Plats',
  },
  {
    id: 'poisson-braise',
    name: 'Poisson Braisé Pili-Pili',
    description: 'Bar entier braisé au charbon, sauce pili-pili maison, accompagné de manioc et légumes grillés.',
    price: '7 500 FCFA',
    image: 'https://images.pexels.com/photos/20067063/pexels-photo-20067063.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'Plats',
    tag: 'Signature',
  },
  {
    id: 'plantains',
    name: 'Plantains Frits & Sauce Gombo',
    description: 'Plantains mûrs frits dorés, servis avec une veloutée sauce gombo au crabe et épices fraîches.',
    price: '3 000 FCFA',
    image: 'https://images.pexels.com/photos/27556971/pexels-photo-27556971.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'Entrées',
  },
  {
    id: 'mix-grill',
    name: 'Assiette Mboa',
    description: 'Sélection de viandes braisées — bœuf, agneau, poulet — marinades maison, fries et sauce tomate confite.',
    price: '8 500 FCFA',
    image: 'https://images.pexels.com/photos/30268878/pexels-photo-30268878.jpeg?auto=compress&cs=tinysrgb&w=900',
    category: 'Plats',
    tag: 'À partager',
  },
];
