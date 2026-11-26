export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Daniel Mfoumou',
    role: 'Critique gastronomique',
    quote: "Une expérience culinaire qui réinvente la cuisine camerounaise avec une élégance rafinée. Le Ndolé signature est tout simplement inoubliable.",
    avatar: 'https://images.pexels.com/photos/14950779/pexels-photo-14950779.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
  },
  {
    id: '2',
    name: 'Aïcha Bello',
    role: "Architecte d'intérieur",
    quote: "L'ambiance est chaleureuse et raffinée. Chaque plat raconte une histoire — celle du Cameroun moderne. Mon adresse préférée à Yaoundé.",
    avatar: 'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
  },
  {
    id: '3',
    name: 'Karl Nguema',
    role: 'Entrepreneur',
    quote: "Service impeccable et saveurs authentiques. Le poisson braisé pili-pili vaut le déplacement à lui seul. Un véritable joyau.",
    avatar: 'https://images.pexels.com/photos/35681211/pexels-photo-35681211.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
  },
];
