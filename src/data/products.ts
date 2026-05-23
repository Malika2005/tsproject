import type { Product, ProductCategory } from '../models/types';

export const ALL_CATEGORIES: readonly ProductCategory[] = [
  'Electronics',
  'Books',
  'Home',
  'Clothing',
  'Sports'
] as const;

export const products = [
  {
    id: 'p-001',
    name: 'Wireless Keyboard',
    description: 'Compact Bluetooth keyboard with quiet keys and long battery life.',
    price: 49.99,
    category: 'Electronics'
  },
  {
    id: 'p-002',
    name: 'TypeScript Handbook',
    description: 'Practical book for learning strict and maintainable TypeScript.',
    price: 29.5,
    category: 'Books'
  },
  {
    id: 'p-003',
    name: 'Ceramic Coffee Mug',
    description: 'Minimal ceramic mug suitable for hot and cold drinks.',
    price: 14.25,
    category: 'Home'
  },
  {
    id: 'p-004',
    name: 'Cotton Hoodie',
    description: 'Comfortable hoodie made from soft cotton blend fabric.',
    price: 64.9,
    category: 'Clothing'
  },
  {
    id: 'p-005',
    name: 'Yoga Mat',
    description: 'Non-slip exercise mat for yoga, stretching, and home workouts.',
    price: 34.99,
    category: 'Sports'
  },
  {
    id: 'p-006',
    name: 'Noise Cancelling Headphones',
    description: 'Over-ear headphones with rich sound and active noise cancellation.',
    price: 129.99,
    category: 'Electronics'
  },
  {
    id: 'p-007',
    name: 'USB-C Charging Cable',
    description: 'Durable braided USB-C cable for charging and data transfer.',
    price: 12.99,
    category: 'Electronics'
  },
  {
    id: 'p-008',
    name: 'Laptop Stand',
    description: 'Adjustable aluminum stand for improving desk ergonomics.',
    price: 39.99,
    category: 'Electronics'
  },
  {
    id: 'p-009',
    name: 'Wireless Mouse',
    description: 'Lightweight wireless mouse with smooth tracking and silent clicks.',
    price: 24.99,
    category: 'Electronics'
  },
  {
    id: 'p-010',
    name: 'Portable Bluetooth Speaker',
    description: 'Compact speaker with clear sound and water-resistant design.',
    price: 59.99,
    category: 'Electronics'
  },
  {
    id: 'p-011',
    name: 'Smart Desk Lamp',
    description: 'LED desk lamp with adjustable brightness and color temperature.',
    price: 44.99,
    category: 'Electronics'
  },
  {
    id: 'p-012',
    name: 'Power Bank',
    description: 'High-capacity portable charger for phones, tablets, and accessories.',
    price: 36.5,
    category: 'Electronics'
  },
  {
    id: 'p-013',
    name: 'Webcam Full HD',
    description: 'Full HD webcam with built-in microphone for video meetings.',
    price: 69.99,
    category: 'Electronics'
  },
  {
    id: 'p-014',
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical keyboard with tactile switches for fast typing.',
    price: 89.99,
    category: 'Electronics'
  },
  {
    id: 'p-015',
    name: 'Wireless Earbuds',
    description: 'Compact earbuds with charging case and clear microphone quality.',
    price: 79.99,
    category: 'Electronics'
  },
  {
    id: 'p-016',
    name: 'Monitor Privacy Filter',
    description: 'Privacy screen filter that helps protect sensitive information.',
    price: 32.99,
    category: 'Electronics'
  },
  {
    id: 'p-017',
    name: 'Clean Code Guide',
    description: 'Book about readable, maintainable, and professional software design.',
    price: 38.75,
    category: 'Books'
  },
  {
    id: 'p-018',
    name: 'JavaScript Patterns',
    description: 'Useful patterns and examples for modern JavaScript developers.',
    price: 33.99,
    category: 'Books'
  },
  {
    id: 'p-019',
    name: 'HTML and CSS Basics',
    description: 'Beginner-friendly guide to building structured and styled web pages.',
    price: 24.99,
    category: 'Books'
  },
  {
    id: 'p-020',
    name: 'Algorithms Illustrated',
    description: 'Visual introduction to common algorithms and problem-solving methods.',
    price: 42.0,
    category: 'Books'
  },
  {
    id: 'p-021',
    name: 'Frontend Testing Manual',
    description: 'Practical guide for testing browser applications and UI logic.',
    price: 31.5,
    category: 'Books'
  },
  {
    id: 'p-022',
    name: 'Database Design Essentials',
    description: 'Clear explanation of tables, relationships, indexes, and normalization.',
    price: 45.25,
    category: 'Books'
  },
  {
    id: 'p-023',
    name: 'UX Design Principles',
    description: 'Book about usability, accessibility, and user-centered product design.',
    price: 28.99,
    category: 'Books'
  },
  {
    id: 'p-024',
    name: 'Software Architecture Notes',
    description: 'Concise notes about scalable architecture and clean module boundaries.',
    price: 47.99,
    category: 'Books'
  },
  {
    id: 'p-025',
    name: 'Productivity Planner',
    description: 'Printed planner for organizing goals, tasks, and weekly priorities.',
    price: 18.99,
    category: 'Books'
  },
  {
    id: 'p-026',
    name: 'English Grammar Workbook',
    description: 'Workbook with exercises for improving writing and grammar skills.',
    price: 21.75,
    category: 'Books'
  },
  {
    id: 'p-027',
    name: 'Glass Water Bottle',
    description: 'Reusable glass bottle with protective sleeve and leak-proof lid.',
    price: 19.99,
    category: 'Home'
  },
  {
    id: 'p-028',
    name: 'Desk Organizer',
    description: 'Wooden organizer for pens, notes, cables, and small desk items.',
    price: 22.99,
    category: 'Home'
  },
  {
    id: 'p-029',
    name: 'Cotton Bed Sheets',
    description: 'Soft breathable cotton sheet set for comfortable sleep.',
    price: 54.99,
    category: 'Home'
  },
  {
    id: 'p-030',
    name: 'Kitchen Knife Set',
    description: 'Stainless steel knife set with comfortable handles and storage block.',
    price: 74.99,
    category: 'Home'
  },
  {
    id: 'p-031',
    name: 'Non-Stick Frying Pan',
    description: 'Durable non-stick frying pan for everyday cooking.',
    price: 27.99,
    category: 'Home'
  },
  {
    id: 'p-032',
    name: 'Scented Candle Set',
    description: 'Relaxing candle set with vanilla, lavender, and citrus scents.',
    price: 16.99,
    category: 'Home'
  },
  {
    id: 'p-033',
    name: 'Storage Basket',
    description: 'Woven basket for storing blankets, toys, or laundry items.',
    price: 25.5,
    category: 'Home'
  },
  {
    id: 'p-034',
    name: 'Wall Clock',
    description: 'Minimal wall clock with silent movement and modern design.',
    price: 23.99,
    category: 'Home'
  },
  {
    id: 'p-035',
    name: 'Memory Foam Pillow',
    description: 'Supportive pillow designed for neck comfort and better sleep.',
    price: 39.99,
    category: 'Home'
  },
  {
    id: 'p-036',
    name: 'Electric Kettle',
    description: 'Fast-boiling kettle with automatic shut-off and stainless steel body.',
    price: 48.99,
    category: 'Home'
  },
  {
    id: 'p-037',
    name: 'Classic Denim Jacket',
    description: 'Everyday denim jacket with a regular fit and button closure.',
    price: 79.99,
    category: 'Clothing'
  },
  {
    id: 'p-038',
    name: 'Basic White T-Shirt',
    description: 'Soft cotton T-shirt with a clean design and comfortable fit.',
    price: 17.99,
    category: 'Clothing'
  },
  {
    id: 'p-039',
    name: 'Slim Fit Jeans',
    description: 'Stretch denim jeans with a modern slim fit.',
    price: 58.99,
    category: 'Clothing'
  },
  {
    id: 'p-040',
    name: 'Running Shorts',
    description: 'Lightweight breathable shorts for running and gym training.',
    price: 26.99,
    category: 'Clothing'
  },
  {
    id: 'p-041',
    name: 'Winter Beanie',
    description: 'Warm knitted beanie for cold weather and casual outfits.',
    price: 15.99,
    category: 'Clothing'
  },
  {
    id: 'p-042',
    name: 'Rain Jacket',
    description: 'Water-resistant jacket with adjustable hood and zip pockets.',
    price: 92.5,
    category: 'Clothing'
  },
  {
    id: 'p-043',
    name: 'Wool Scarf',
    description: 'Soft scarf made for warmth, comfort, and everyday style.',
    price: 24.5,
    category: 'Clothing'
  },
  {
    id: 'p-044',
    name: 'Casual Sneakers',
    description: 'Comfortable sneakers for daily walking and casual outfits.',
    price: 69.99,
    category: 'Clothing'
  },
  {
    id: 'p-045',
    name: 'Leather Belt',
    description: 'Classic leather belt with metal buckle and adjustable fit.',
    price: 29.99,
    category: 'Clothing'
  },
  {
    id: 'p-046',
    name: 'Polo Shirt',
    description: 'Breathable polo shirt suitable for casual and smart looks.',
    price: 34.99,
    category: 'Clothing'
  },
  {
    id: 'p-047',
    name: 'Resistance Bands',
    description: 'Set of resistance bands for strength training and stretching.',
    price: 21.99,
    category: 'Sports'
  },
  {
    id: 'p-048',
    name: 'Dumbbell Set',
    description: 'Adjustable dumbbell set for home strength workouts.',
    price: 119.99,
    category: 'Sports'
  },
  {
    id: 'p-049',
    name: 'Football Ball',
    description: 'Durable football suitable for practice and casual games.',
    price: 29.99,
    category: 'Sports'
  },
  {
    id: 'p-050',
    name: 'Basketball',
    description: 'Indoor and outdoor basketball with strong grip texture.',
    price: 32.99,
    category: 'Sports'
  },
  {
    id: 'p-051',
    name: 'Tennis Racket',
    description: 'Lightweight tennis racket for beginners and recreational players.',
    price: 84.99,
    category: 'Sports'
  },
  {
    id: 'p-052',
    name: 'Cycling Gloves',
    description: 'Padded gloves for cycling comfort and better handlebar grip.',
    price: 18.99,
    category: 'Sports'
  },
  {
    id: 'p-053',
    name: 'Jump Rope',
    description: 'Adjustable jump rope for cardio training and warm-ups.',
    price: 11.99,
    category: 'Sports'
  },
  {
    id: 'p-054',
    name: 'Sports Water Bottle',
    description: 'Lightweight bottle with quick-open cap for workouts and travel.',
    price: 13.99,
    category: 'Sports'
  },
  {
    id: 'p-055',
    name: 'Fitness Tracker Band',
    description: 'Simple fitness band for tracking steps, distance, and activity.',
    price: 49.99,
    category: 'Sports'
  },
  {
    id: 'p-056',
    name: 'Gym Bag',
    description: 'Spacious gym bag with shoe compartment and adjustable strap.',
    price: 39.99,
    category: 'Sports'
  },
  {
    id: 'p-057',
    name: 'Tablet Sleeve',
    description: 'Protective sleeve for tablets with soft lining and zipper closure.',
    price: 19.99,
    category: 'Electronics'
  },
  {
    id: 'p-058',
    name: 'Notebook Set',
    description: 'Set of three notebooks for study, work, and daily planning.',
    price: 12.49,
    category: 'Books'
  },
  {
    id: 'p-059',
    name: 'Plant Pot',
    description: 'Decorative ceramic pot for indoor plants and small flowers.',
    price: 17.5,
    category: 'Home'
  },
  {
    id: 'p-060',
    name: 'Baseball Cap',
    description: 'Adjustable cap with breathable fabric and curved brim.',
    price: 22.99,
    category: 'Clothing'
  }
] as const satisfies readonly Product[];