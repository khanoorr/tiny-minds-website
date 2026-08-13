export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  month: string;
  day: string;
  description: string;
  image: string;
}

export const events: SchoolEvent[] = [
  {
    id: 'e1',
    title: 'Annual Day Celebration',
    date: '2026-01-15',
    month: 'Jan',
    day: '15',
    description: 'A spectacular showcase of dance, drama and music performances by our little stars on stage.',
    image: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=500&h=300&fit=crop',
  },
  {
    id: 'e2',
    title: 'Sports Day',
    date: '2026-02-10',
    month: 'Feb',
    day: '10',
    description: 'A fun-filled day of races, team activities and physical challenges that promote fitness and teamwork.',
    image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=500&h=300&fit=crop',
  },
  {
    id: 'e3',
    title: 'Storytelling Week',
    date: '2026-03-03',
    month: 'Mar',
    day: '03',
    description: 'A magical week of stories, puppets and imagination, building a love for reading and language.',
    image: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=500&h=300&fit=crop',
  },
  {
    id: 'e4',
    title: 'Art Exhibition',
    date: '2026-04-18',
    month: 'Apr',
    day: '18',
    description: 'Showcasing the creative masterpieces of our little artists. Parents are invited to celebrate their talents.',
    image: 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=500&h=300&fit=crop',
  },
  {
    id: 'e5',
    title: 'Parent-Teacher Meet',
    date: '2026-05-22',
    month: 'May',
    day: '22',
    description: 'An opportunity for parents and teachers to discuss each child\'s growth, milestones and development.',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=500&h=300&fit=crop',
  },
  {
    id: 'e6',
    title: 'Nature Field Trip',
    date: '2026-06-12',
    month: 'Jun',
    day: '12',
    description: 'An exciting outdoor adventure to explore nature, plants and animals, sparking curiosity and wonder.',
    image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=500&h=300&fit=crop',
  },
];
