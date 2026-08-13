export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const features: Feature[] = [
  {
    id: 'f1',
    title: 'Safe & Secure Environment',
    description: 'CCTV-monitored campus, trained staff and strict safety protocols so your child is always protected.',
    icon: 'Shield',
  },
  {
    id: 'f2',
    title: 'Experienced Teachers',
    description: 'Our dedicated educators bring years of experience in early childhood development and child-centered teaching.',
    icon: 'GraduationCap',
  },
  {
    id: 'f3',
    title: 'Child-Centered Learning',
    description: 'Every activity is designed around your child\'s unique pace, interests and developmental needs.',
    icon: 'Heart',
  },
  {
    id: 'f4',
    title: 'Creative Activities',
    description: 'Art, music, dance, drama and hands-on projects that nurture imagination and self-expression.',
    icon: 'Sparkles',
  },
  {
    id: 'f5',
    title: 'Happy Learning Environment',
    description: 'Bright, colorful classrooms filled with laughter, warmth and the joy of learning through play.',
    icon: 'Sun',
  },
  {
    id: 'f6',
    title: 'Strong Parent Partnership',
    description: 'Regular updates, open communication and events that keep parents connected to their child\'s journey.',
    icon: 'Users',
  },
];
