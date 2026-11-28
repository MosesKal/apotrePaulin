export const filters = ['Tous', 'Enseignement', 'Rencontres'] as const;
export type Filter = (typeof filters)[number];

export type Photograph = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<Filter, 'Tous'>;
  width: number;
  height: number;
};

export const photographs: readonly Photograph[] = [
  {
    id: 'priere',
    src: '/images/ministry/priere.jpg',
    alt: 'L’Apôtre Paulin Mambwe en prière, les bras ouverts, lors d’un culte.',
    caption: 'Un temps de prière',
    category: 'Rencontres',
    width: 2048,
    height: 1364,
  },
  {
    id: 'predication',
    src: '/images/ministry/predication.jpg',
    alt: 'L’Apôtre Paulin Mambwe s’adresse à l’assemblée, un microphone à la main.',
    caption: 'La Parole partagée',
    category: 'Enseignement',
    width: 1366,
    height: 2048,
  },
  {
    id: 'transmission',
    src: '/images/ministry/transmission.jpg',
    alt: 'L’Apôtre Paulin Mambwe enseigne à côté d’un pupitre portant une Bible ouverte.',
    caption: 'Au cœur des Écritures',
    category: 'Enseignement',
    width: 1366,
    height: 2048,
  },
  {
    id: 'culte',
    src: '/images/ministry/culte.jpg',
    alt: 'L’Apôtre Paulin Mambwe sourit, les mains levées, derrière un pupitre lors d’un culte.',
    caption: 'La joie de se retrouver',
    category: 'Rencontres',
    width: 1080,
    height: 720,
  },
];
