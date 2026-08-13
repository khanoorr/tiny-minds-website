export interface Program {
  id: string;
  title: string;
  age: string;
  description: string;
  learningFocus: string[];
  image: string;
  color: string;
}

export const programs: Program[] = [
  {
    id: 'play-group',
    title: 'Play Group',
    age: 'Age 1.5-2.5',
    description:
      'A warm, welcoming environment where toddlers take their first steps into the world of learning through play and guided discovery.',
    learningFocus: [
      'Sensory play & exploration',
      'Basic motor skills',
      'Social interaction',
      'Language development',
    ],
    image: '/images/programs/playgroup.jpg',
    color: 'var(--color-yellow)',
  },
  {
    id: 'nursery',
    title: 'Nursery',
    age: 'Age 2.5-3.5',
    description:
      'A gentle introduction to the world of learning through play, sensory exploration, and social interaction in a warm and nurturing environment.',
    learningFocus: [
      'Sensory play & motor skills',
      'Language development',
      'Social skills & sharing',
      'Creative expression',
    ],
    image: '/images/programs/nursery.jpg',
    color: 'var(--color-coral)',
  },
  {
    id: 'jr-kg',
    title: 'Jr. KG',
    age: 'Age 3-4',
    description:
      'Building curiosity and confidence through structured play, early literacy, number concepts, and creative activities that spark the love for learning.',
    learningFocus: [
      'Early literacy & phonics',
      'Number recognition',
      'Art & creative play',
      'Physical development',
    ],
    image: '/images/programs/jr-kg.jpg',
    color: 'var(--color-sky)',
  },
  {
    id: 'sr-kg',
    title: 'Sr. KG',
    age: 'Age 4-5',
    description:
      'Preparing young minds for primary school with a focus on reading readiness, mathematical thinking, scientific curiosity, and independent learning skills.',
    learningFocus: [
      'Reading readiness',
      'Mathematical thinking',
      'Science & discovery',
      'School readiness skills',
    ],
    image: '/images/programs/sr-kg.jpg',
    color: 'var(--color-mint)',
  },
];
