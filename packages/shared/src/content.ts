import type { Service, PricingTier, TeamMember, KidsClass } from './types';

export const services: Service[] = [
  {
    id: 'adults',
    slug: 'servicii-adulti',
    title: { ro: 'Clase Adulți', en: 'Adult Classes' },
    description: {
      ro: 'Cursuri de dans pentru adulți la toate nivelurile — de la începători la avansați. Descoperă stiluri diverse într-un mediu prietenos și motivant.',
      en: 'Dance classes for adults at all levels — from beginners to advanced. Discover diverse styles in a friendly and motivating environment.',
    },
    icon: '🎶',
    href: '/services/adults',
    color: '#c5a05f',
  },
  {
    id: 'kids',
    slug: 'servicii-kids',
    title: { ro: 'Clase Copii', en: 'Kids Classes' },
    description: {
      ro: 'Programe speciale pentru copii care combină mișcarea, creativitatea și distracția. Clase pentru toate vârstele, de la 3 ani în sus.',
      en: 'Special programs for children combining movement, creativity and fun. Classes for all ages, from 3 years and up.',
    },
    icon: '⭐',
    href: '/services/kids',
    color: '#e8a87c',
  },
  {
    id: 'wedding',
    slug: 'dansul-mirilor',
    title: { ro: 'Dansul Mirilor', en: 'Wedding Dance' },
    description: {
      ro: 'Coregrafie personalizată pentru primul dans al mirilor. Transformăm momentul vostru special într-o amintire de neuitat.',
      en: 'Personalized choreography for the bride and groom\'s first dance. We transform your special moment into an unforgettable memory.',
    },
    icon: '💍',
    href: '/wedding',
    color: '#b8906e',
  },
];

export const kidsClasses: KidsClass[] = [
  {
    id: 'minidancers',
    name: 'Minidancers',
    ageRange: { ro: '3+ ani', en: '3+ years' },
    description: {
      ro: 'Minidancers este o clasă vibrantă și captivantă, special concepută pentru copiii de peste 3 ani, oferind o introducere jucăușă și educativă în lumea dansului. Această clasă încurajează dezvoltarea abilităților motorii, coordonarea și creativitatea, oferind copiilor o experiență distractivă și stimulativă.',
      en: 'Minidancers is a vibrant and captivating dance class, specially designed for children over 3 years old, offering a playful and educational introduction to the world of dance. This class encourages the development of motor skills, coordination and creativity, offering children a fun and stimulating experience.',
    },
    instructors: ['Elena Pisica', 'Alexandra Mătusescu'],
  },
  {
    id: 'little-dancers',
    name: 'Little Dancers',
    ageRange: { ro: '5–8 ani', en: '5–8 years' },
    description: {
      ro: 'O clasă dinamică pentru copiii care doresc să exploreze mai profund lumea dansului. Se pune accent pe tehnică, expresivitate și lucrul în echipă.',
      en: 'A dynamic class for children who want to explore the world of dance more deeply. The focus is on technique, expressiveness and teamwork.',
    },
    instructors: ['Elena Pisica', 'Alexandra Mătusescu'],
  },
  {
    id: 'sport-dance',
    name: 'Dans Sportiv',
    ageRange: { ro: '7–14 ani', en: '7–14 years' },
    description: {
      ro: 'Dans sportiv competițional pentru copiii pasionați de performanță. Programul include tehnici de bază și pregătire pentru competiții.',
      en: 'Competitive sports dance for children passionate about performance. The program includes basic techniques and competition preparation.',
    },
    instructors: ['Elena Pisica'],
  },
];

export const team: TeamMember[] = [
  {
    name: 'Elena Pisica',
    role: { ro: 'Instructor Principal', en: 'Lead Instructor' },
    bio: {
      ro: 'Instructor cu experiență vastă în dans sportiv și coregrafie pentru copii și adulți.',
      en: 'Instructor with vast experience in sports dance and choreography for children and adults.',
    },
  },
  {
    name: 'Alexandra Mătusescu',
    role: { ro: 'Instructor Copii', en: 'Kids Instructor' },
    bio: {
      ro: 'Specialist în programe de dans pentru cei mai mici, cu o abordare creativă și energică.',
      en: 'Specialist in dance programs for the youngest, with a creative and energetic approach.',
    },
  },
];

export const pricingTiers: PricingTier[] = [
  {
    id: 'trial',
    name: { ro: 'Clasă de Probă', en: 'Trial Class' },
    price: 0,
    currency: 'RON',
    period: { ro: 'o singură ședință', en: 'single session' },
    features: [
      { ro: '1 clasă de dans la alegere', en: '1 dance class of your choice' },
      { ro: 'Evaluare nivel', en: 'Level assessment' },
      { ro: 'Consultanță gratuită', en: 'Free consultation' },
    ],
  },
  {
    id: 'basic',
    name: { ro: 'Basic', en: 'Basic' },
    price: 250,
    currency: 'RON',
    period: { ro: '/lună', en: '/month' },
    features: [
      { ro: '4 clase pe lună', en: '4 classes per month' },
      { ro: 'Acces la toate stilurile', en: 'Access to all styles' },
      { ro: 'Suport online', en: 'Online support' },
    ],
  },
  {
    id: 'premium',
    name: { ro: 'Premium', en: 'Premium' },
    price: 420,
    currency: 'RON',
    period: { ro: '/lună', en: '/month' },
    features: [
      { ro: '8 clase pe lună', en: '8 classes per month' },
      { ro: 'Acces nelimitat la stiluri', en: 'Unlimited access to styles' },
      { ro: 'Sesiuni individuale incluse', en: 'Individual sessions included' },
      { ro: 'Prioritate la rezervări', en: 'Booking priority' },
    ],
    highlighted: true,
  },
  {
    id: 'unlimited',
    name: { ro: 'Nelimitat', en: 'Unlimited' },
    price: 650,
    currency: 'RON',
    period: { ro: '/lună', en: '/month' },
    features: [
      { ro: 'Clase nelimitate', en: 'Unlimited classes' },
      { ro: 'Acces exclusiv evenimente', en: 'Exclusive event access' },
      { ro: '2 sesiuni individuale/lună', en: '2 individual sessions/month' },
      { ro: 'Acces prioritar program', en: 'Priority schedule access' },
      { ro: 'Reducere 10% shop', en: '10% shop discount' },
    ],
  },
];
