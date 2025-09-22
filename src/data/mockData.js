export const teas = [
  {
    teaId: '1',
    name: 'Dragon Well Green',
    description: 'A delicate, pan-fired green tea with a fresh, vegetal character and subtle sweetness.',
    origin: 'Hangzhou, China',
    flavorProfile: ['Vegetal', 'Sweet', 'Fresh', 'Grassy'],
    tastingNotes: 'Light body with notes of fresh grass, steamed vegetables, and a hint of chestnut. The finish is clean and refreshing with a subtle mineral quality.',
    brewingInstructions: 'Water: 175°F (79°C), Steep: 2-3 minutes, Tea: 1 tsp per cup',
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc0e9158f4ba?w=500',
    price: 24.99,
    category: 'Green Tea'
  },
  {
    teaId: '2',
    name: 'Earl Grey Supreme',
    description: 'A premium Ceylon black tea elevated with bergamot oil, cornflower petals, and lavender.',
    origin: 'Sri Lanka',
    flavorProfile: ['Citrusy', 'Floral', 'Bold', 'Aromatic'],
    tastingNotes: 'Full-bodied black tea with bright bergamot citrus, delicate lavender notes, and beautiful cornflower petals that create a sophisticated and aromatic cup.',
    brewingInstructions: 'Water: 212°F (100°C), Steep: 3-5 minutes, Tea: 1 tsp per cup',
    imageUrl: 'https://images.unsplash.com/photo-1597318181409-cf64e4940c78?w=500',
    price: 28.99,
    category: 'Black Tea'
  },
  {
    teaId: '3',
    name: 'Chamomile Dreams',
    description: 'Pure Egyptian chamomile flowers offering natural relaxation and gentle sweetness.',
    origin: 'Egypt',
    flavorProfile: ['Floral', 'Sweet', 'Calming', 'Honey-like'],
    tastingNotes: 'Delicate golden liquor with apple-like sweetness, gentle honey notes, and a soothing floral finish. Naturally caffeine-free.',
    brewingInstructions: 'Water: 212°F (100°C), Steep: 5-7 minutes, Tea: 1 tbsp per cup',
    imageUrl: 'https://images.unsplash.com/photo-1597318181409-cf64e4940c78?w=500',
    price: 19.99,
    category: 'Herbal'
  },
  {
    teaId: '4',
    name: 'Jade Oolong',
    description: 'A traditional Taiwanese high-mountain oolong with complex floral and fruity characteristics.',
    origin: 'Taiwan',
    flavorProfile: ['Floral', 'Fruity', 'Complex', 'Smooth'],
    tastingNotes: 'Medium body with orchid-like floral notes, hints of tropical fruit, and a lingering sweet finish. Multiple infusions reveal evolving flavor layers.',
    brewingInstructions: 'Water: 195°F (90°C), Steep: 3-4 minutes, Tea: 1 tsp per cup',
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc0e9158f4ba?w=500',
    price: 45.99,
    category: 'Oolong'
  },
  {
    teaId: '5',
    name: 'White Peony',
    description: 'A rare white tea with delicate silver buds and tender leaves, offering subtle complexity.',
    origin: 'Fujian, China',
    flavorProfile: ['Delicate', 'Sweet', 'Light', 'Subtle'],
    tastingNotes: 'Very light body with gentle sweetness, hints of melon and peach, and a clean, refreshing finish. Low caffeine content.',
    brewingInstructions: 'Water: 185°F (85°C), Steep: 4-6 minutes, Tea: 1.5 tsp per cup',
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc0e9158f4ba?w=500',
    price: 38.99,
    category: 'White Tea'
  },
  {
    teaId: '6',
    name: 'Spiced Chai Blend',
    description: 'Authentic Indian black tea blended with cardamom, cinnamon, ginger, and cloves.',
    origin: 'Assam, India',
    flavorProfile: ['Spicy', 'Warming', 'Rich', 'Aromatic'],
    tastingNotes: 'Full-bodied black tea with warming spices - cardamom and cinnamon lead, followed by ginger heat and clove depth. Perfect with milk.',
    brewingInstructions: 'Water: 212°F (100°C), Steep: 4-5 minutes, Tea: 1 tsp per cup',
    imageUrl: 'https://images.unsplash.com/photo-1597318181409-cf64e4940c78?w=500',
    price: 22.99,
    category: 'Spiced Tea'
  }
];

export const teaFlights = [
  {
    flightId: '1',
    name: 'Green Tea Journey',
    description: 'Explore the diverse world of green teas from China and Japan.',
    teas: ['1', '3', '5'],
    price: 65.99,
    duration: '45 minutes',
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc0e9158f4ba?w=500'
  },
  {
    flightId: '2',
    name: 'Evening Serenity',
    description: 'Caffeine-free herbal teas perfect for winding down.',
    teas: ['3', '5'],
    price: 45.99,
    duration: '30 minutes',
    imageUrl: 'https://images.unsplash.com/photo-1597318181409-cf64e4940c78?w=500'
  }
];

export const meditationSessions = [
  {
    sessionId: '1',
    title: 'Morning Tea Ritual',
    description: 'Start your day with mindful tea preparation and meditation.',
    audioUrl: '/audio/morning-ritual.mp3',
    videoUrl: null,
    duration: 15,
    theme: 'Morning Energy',
    difficulty: 'Beginner',
    category: 'Ritual'
  },
  {
    sessionId: '2',
    title: 'Stress Release & Green Tea',
    description: 'Release tension while savoring the calming properties of green tea.',
    audioUrl: '/audio/stress-release.mp3',
    videoUrl: null,
    duration: 20,
    theme: 'Stress Relief',
    difficulty: 'Beginner',
    category: 'Healing'
  },
  {
    sessionId: '3',
    title: 'Evening Wind Down',
    description: 'End your day with chamomile tea and peaceful meditation.',
    audioUrl: '/audio/evening-winddown.mp3',
    videoUrl: null,
    duration: 25,
    theme: 'Sleep Preparation',
    difficulty: 'Intermediate',
    category: 'Evening'
  },
  {
    sessionId: '4',
    title: 'Focus & Clarity',
    description: 'Enhance concentration with oolong tea meditation.',
    audioUrl: '/audio/focus-clarity.mp3',
    videoUrl: null,
    duration: 18,
    theme: 'Mental Clarity',
    difficulty: 'Intermediate',
    category: 'Focus'
  },
  {
    sessionId: '5',
    title: 'Heart Opening Ceremony',
    description: 'Connect with your emotions through white tea meditation.',
    audioUrl: '/audio/heart-opening.mp3',
    videoUrl: null,
    duration: 30,
    theme: 'Emotional Balance',
    difficulty: 'Advanced',
    category: 'Spiritual'
  },
  {
    sessionId: '6',
    title: 'Gratitude & Reflection',
    description: 'Practice gratitude while enjoying your favorite tea blend.',
    audioUrl: '/audio/gratitude.mp3',
    videoUrl: null,
    duration: 12,
    theme: 'Gratitude',
    difficulty: 'Beginner',
    category: 'Mindfulness'
  }
];

export const steepcationPackages = [
  {
    packageId: '1',
    name: 'Weekend Reset',
    description: 'A 2-day digital retreat focused on tea meditation and mindful reset.',
    price: 199,
    duration: '2 days',
    includedContent: [
      '6 guided meditation sessions',
      'Tea tasting guide with 4 premium teas',
      'Digital journaling prompts',
      'Live Q&A with wellness expert',
      'Exclusive retreat handbook'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500',
    level: 'Beginner to Intermediate'
  },
  {
    packageId: '2',
    name: 'Deep Dive Sanctuary',
    description: 'An intensive 1-day immersion into advanced tea meditation practices.',
    price: 299,
    duration: '1 day',
    includedContent: [
      '8 progressive meditation sessions',
      'Premium tea ceremony kit',
      'One-on-one coaching session',
      'Advanced breathing techniques',
      'Personalized tea recommendations',
      'Lifetime access to recordings'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500',
    level: 'Intermediate to Advanced'
  }
];

export const subscriptionTiers = [
  {
    id: 'tea-explorer',
    name: 'Tea Explorer',
    price: 15,
    interval: 'month',
    description: 'Perfect for beginners exploring tea meditation',
    features: [
      'Access to basic meditation library',
      'Monthly tea guides and education',
      'Community forum access',
      'Email support'
    ],
    popular: false
  },
  {
    id: 'serenity-seeker',
    name: 'Serenity Seeker',
    price: 45,
    interval: 'month',
    description: 'For dedicated practitioners seeking deeper experiences',
    features: [
      'Full meditation library access',
      'Exclusive monthly content',
      'Priority customer support',
      '20% discount on tea purchases',
      'Monthly live group sessions',
      'Advanced tea pairing guides'
    ],
    popular: true
  },
  {
    id: 'zen-master',
    name: 'Zen Master',
    price: 89,
    interval: 'month',
    description: 'Ultimate experience for tea meditation masters',
    features: [
      'Everything in Serenity Seeker',
      'Monthly 1-on-1 coaching session',
      'Early access to new content',
      'Complimentary quarterly tea kit',
      '30% discount on all purchases',
      'Exclusive master class sessions'
    ],
    popular: false
  }
];