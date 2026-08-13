export interface LearningStep {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

export const learningSteps: LearningStep[] = [
  {
    id: 'l1',
    number: '01',
    title: 'Play',
    description: 'Every great discovery starts with play. Children learn best when they are free to explore, imagine and experiment in a safe, supportive space.',
    image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&h=400&fit=crop',
    icon: 'Gamepad2',
  },
  {
    id: 'l2',
    number: '02',
    title: 'Explore',
    description: 'Curiosity is nurtured through hands-on activities, sensory experiences and open-ended questions that invite children to discover the world around them.',
    image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=600&h=400&fit=crop',
    icon: 'Compass',
  },
  {
    id: 'l3',
    number: '03',
    title: 'Create',
    description: 'Through art, music, stories and building, children express their ideas, develop fine motor skills and learn that their voice and vision matter.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop',
    icon: 'Paintbrush',
  },
  {
    id: 'l4',
    number: '04',
    title: 'Discover',
    description: 'Pattern recognition, early math, science experiments and language activities build cognitive foundations that prepare children for a lifetime of learning.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop',
    icon: 'Lightbulb',
  },
  {
    id: 'l5',
    number: '05',
    title: 'Grow',
    description: 'With each experience, children grow in confidence, empathy, independence and the joy of knowing they can achieve anything they set their minds to.',
    image: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=600&h=400&fit=crop',
    icon: 'Sprout',
  },
];
