export interface Testimonial {
  id: string;
  quote: string;
  parentName: string;
  childClass: string;
  photo?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'We have seen such a beautiful change in our child\'s confidence and curiosity. Tiny Minds Pre School truly feels like a second home for our daughter.',
    parentName: 'Priya & Rahul Sharma',
    childClass: 'Sr. KG',
  },
  {
    id: 't2',
    quote:
      'The teachers here are incredibly warm and caring. Our son wakes up excited every morning to go to school. That says everything.',
    parentName: 'Ananya Gupta',
    childClass: 'Jr. KG',
  },
  {
    id: 't3',
    quote:
      'What impressed us most is the balance between learning and play. Our child is learning so much while having the time of her life.',
    parentName: 'Meera & Vikram Patel',
    childClass: 'Nursery',
  },
  {
    id: 't4',
    quote:
      'The creative activities and nurturing environment have truly helped our son blossom. We couldn\'t be happier with our choice.',
    parentName: 'Sneha Reddy',
    childClass: 'Sr. KG',
  },
  {
    id: 't5',
    quote:
      'From day one, the school made us feel welcome. The communication, the care, the curriculum - everything is thoughtful and child-first.',
    parentName: 'Deepak & Ritu Mehta',
    childClass: 'Jr. KG',
  },
];
