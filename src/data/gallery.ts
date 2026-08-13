export type GalleryCategory = 'all' | 'classroom' | 'activities' | 'events' | 'outdoor' | 'celebrations';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  title: string;
}

export const galleryCategories: { value: GalleryCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'classroom', label: 'Classroom' },
  { value: 'activities', label: 'Activities' },
  { value: 'events', label: 'Events' },
  { value: 'outdoor', label: 'Outdoor' },
  { value: 'celebrations', label: 'Celebrations' },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=400&fit=crop',
    alt: 'Children engaged in creative art activities in a bright classroom',
    category: 'classroom',
    title: 'Creative Art Time',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1587654780291-39c9404d7dd0?w=600&h=400&fit=crop',
    alt: 'Children playing together in the outdoor play area',
    category: 'outdoor',
    title: 'Outdoor Play',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=600&h=400&fit=crop',
    alt: 'Annual day celebration with colorful decorations',
    category: 'celebrations',
    title: 'Annual Day Celebration',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=600&h=400&fit=crop',
    alt: 'Children reading books in the cozy reading corner',
    category: 'classroom',
    title: 'Reading Corner',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&h=400&fit=crop',
    alt: 'Art and craft activities with colorful materials',
    category: 'activities',
    title: 'Craft Workshop',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&h=400&fit=crop',
    alt: 'Sports day activities with excited children',
    category: 'events',
    title: 'Sports Day Fun',
  },
  {
    id: 'g7',
    src: 'https://images.unsplash.com/photo-1540479859555-17af45c78602?w=600&h=400&fit=crop',
    alt: 'Children exploring the garden and learning about plants',
    category: 'outdoor',
    title: 'Garden Exploration',
  },
  {
    id: 'g8',
    src: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=600&h=400&fit=crop',
    alt: 'Colourful birthday celebration in school',
    category: 'celebrations',
    title: 'Birthday Celebrations',
  },
  {
    id: 'g9',
    src: 'https://images.unsplash.com/photo-1602407294553-6ac9170b3ed0?w=600&h=400&fit=crop',
    alt: 'Music class with children playing instruments',
    category: 'activities',
    title: 'Music & Rhythm',
  },
  {
    id: 'g10',
    src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop',
    alt: 'Children learning together in a bright modern classroom',
    category: 'classroom',
    title: 'Learning Together',
  },
  {
    id: 'g11',
    src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop',
    alt: 'Teacher helping students with an activity',
    category: 'activities',
    title: 'Guided Learning',
  },
  {
    id: 'g12',
    src: 'https://images.unsplash.com/photo-1511949860663-92c5c57d48a7?w=600&h=400&fit=crop',
    alt: 'Festive Diwali celebration at school',
    category: 'celebrations',
    title: 'Festival Celebrations',
  },
];
