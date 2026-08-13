export interface CampusArea {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const campusAreas: CampusArea[] = [
  {
    id: 'c1',
    title: 'Bright Classrooms',
    description: 'Spacious, sunlit rooms designed to inspire curiosity and comfort.',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop',
  },
  {
    id: 'c2',
    title: 'Play Area',
    description: 'Safe, colorful play zones where children run, climb and explore freely.',
    image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&h=400&fit=crop',
  },
  {
    id: 'c3',
    title: 'Reading Corner',
    description: 'A cozy nook filled with picture books and stories to spark imagination.',
    image: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=600&h=400&fit=crop',
  },
  {
    id: 'c4',
    title: 'Activity Room',
    description: 'A vibrant space for art, craft, music and creative expression.',
    image: 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&h=400&fit=crop',
  },
  {
    id: 'c5',
    title: 'Outdoor Garden',
    description: 'A green haven where children connect with nature and learn outdoors.',
    image: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=600&h=400&fit=crop',
  },
  {
    id: 'c6',
    title: 'Creative Studio',
    description: 'A dedicated space for painting, building and imaginative projects.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop',
  },
];
