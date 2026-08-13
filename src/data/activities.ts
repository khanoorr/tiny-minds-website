export interface Activity {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export const activities: Activity[] = [
  {
    id: 'art-craft',
    title: 'Art & Craft',
    description: 'Exploring colors, textures and materials to express creativity and develop fine motor skills.',
    icon: 'Palette',
    image: '/images/activities/art-craft.jpg',
  },
  {
    id: 'music-movement',
    title: 'Music & Movement',
    description: 'Singing, dancing and rhythm activities that build coordination, memory and joy.',
    icon: 'Music',
    image: '/images/activities/music.jpg',
  },
  {
    id: 'storytelling',
    title: 'Storytelling',
    description: 'Imaginative stories that build vocabulary, listening skills and a lifelong love for reading.',
    icon: 'BookOpen',
    image: '/images/activities/storytelling.jpg',
  },
  {
    id: 'early-math',
    title: 'Early Mathematics',
    description: 'Learning numbers, shapes and patterns through hands-on activities and playful exploration.',
    icon: 'Calculator',
    image: '/images/activities/math.jpg',
  },
  {
    id: 'language-phonics',
    title: 'Language & Phonics',
    description: 'Building strong foundations in reading and writing through phonics-based learning.',
    icon: 'Languages',
    image: '/images/activities/language.jpg',
  },
  {
    id: 'nature',
    title: 'Nature & Exploration',
    description: 'Discovering the natural world through outdoor activities, gardening and science experiments.',
    icon: 'Leaf',
    image: '/images/activities/nature.jpg',
  },
  {
    id: 'puzzles',
    title: 'Puzzles & Problem Solving',
    description: 'Developing critical thinking and logical reasoning through fun puzzles and brain games.',
    icon: 'Puzzle',
    image: '/images/activities/puzzles.jpg',
  },
  {
    id: 'physical',
    title: 'Physical Activities',
    description: 'Running, climbing and playing to build strength, balance and healthy habits for life.',
    icon: 'Dumbbell',
    image: '/images/activities/physical.jpg',
  },
];
