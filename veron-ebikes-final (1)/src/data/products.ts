export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: { es: string; en: string };
  image: string;
  gallery?: string[];
  features: { es: string[]; en: string[] };
  rating: number;
  reviewsCount: number;
}

export const products: Product[] = [
  {
    id: 'veron-fold',
    name: 'Veron Fold',
    slug: 'veron-fold',
    price: 1899,
    rating: 4.8,
    reviewsCount: 423,
    description: {
      es: 'Veron Fold — Libertad urbana sobre dos ruedas\n\nLa Veron Fold es la compañera perfecta para la vida en la ciudad. Su diseño plegable te permite llevarla contigo a todas partes: súbela al metro, guárdala bajo tu escritorio o métela en el maletero sin esfuerzo. Con una autonomía de hasta 60 km, podrás moverte por la ciudad durante días sin preocuparte por recargar.',
      en: 'Veron Fold — Urban freedom on two wheels\n\nThe Veron Fold is the perfect companion for city life. Its folding design allows you to take it everywhere: bring it on the subway, store it under your desk, or put it in the trunk effortlessly. With a range of up to 60 km, you can move around the city for days without worrying about recharging.'
    },
    image: '/images/veron-fold.jpg',
    gallery: [
      '/images/veron-fold.jpg',
      '/images/veron-fold-2.jpg',
      '/images/veron-fold-3.jpg',
      '/images/veron-fold-4.jpg'
    ],
    features: {
      es: [
        'Motor Brushless de 250W de alto rendimiento',
        'Batería de litio premium (Autonomía hasta 60 km)',
        'Cuadro de aleación de aluminio aeroespacial',
        'Frenos de disco hidráulicos para máxima seguridad',
        'Transmisión Shimano de 7 velocidades'
      ],
      en: [
        '250W high-performance Brushless motor',
        'Premium lithium battery (Up to 60 km range)',
        'Aerospace aluminum alloy frame',
        'Hydraulic disc brakes for maximum safety',
        '7-speed Shimano transmission'
      ]
    }
  },
  {
    id: 'veron-mountain',
    name: 'Veron Mountain',
    slug: 'veron-mountain',
    price: 2199,
    rating: 4.8,
    reviewsCount: 512,
    description: {
      es: 'Veron Mountain — Aventura sin límites\n\nLa Veron Mountain está hecha para quienes no se conforman con el asfalto. Su robusto chasis, su potente motor y sus neumáticos preparados para todo terreno te llevan hasta donde otros no llegan. Y con una autonomía de hasta 80 km, podrás recorrer rutas largas, subir puertos y descubrir nuevos senderos sin pensar en la batería.',
      en: 'Veron Mountain — Adventure without limits\n\nThe Veron Mountain is built for those who don\'t settle for asphalt. Its robust chassis, powerful motor, and all-terrain tires take you where others can\'t reach. With a range of up to 80 km, you can ride long routes, climb passes, and discover new trails without worrying about the battery.'
    },
    image: '/images/veron-mountain.jpg',
    gallery: [
      '/images/veron-mountain.jpg',
      '/images/veron-mountain-2.jpg',
      '/images/veron-mountain-3.jpg',
      '/images/veron-mountain-4.jpg'
    ],
    features: {
      es: [
        'Motor Central de 250W con sensor de par de alta precisión',
        'Batería integrada de 500Wh (Autonomía hasta 80 km)',
        'Cuadro de fibra de carbono ultraligero y resistente',
        'Suspensión integral con horquilla de aire regulable',
        'Frenos de disco hidráulicos de 4 pistones'
      ],
      en: [
        '250W Mid-drive motor with high-precision torque sensor',
        'Integrated 500Wh battery (Up to 80 km range)',
        'Ultralight and resistant carbon fiber frame',
        'Full suspension with adjustable air fork',
        '4-piston hydraulic disc brakes'
      ]
    }
  }
];
