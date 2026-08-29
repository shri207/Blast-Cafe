import { MenuItem, ComboDeal, Review, GalleryItem, StoreInfo } from '../types';

export const STORE_INFO: StoreInfo = {
  name: "Blast Cafe",
  tagline: "BOLD. CRISPY. BLASTED WITH FLAVOUR.",
  address: "No. 157, New No. 112, Old VM St, Balaji Nagar, Royapettah",
  area: "Royapettah",
  city: "Chennai, Tamil Nadu",
  pincode: "600014",
  phone: "07904895582",
  phoneDisplay: "079048 95582",
  whatsapp: "917904895582",
  rating: 4.9,
  totalReviews: 234,
  priceRange: "₹200–400 per person",
  hours: "11:30 AM – 10:30 PM (Daily)",
  openTimeHour: 11,
  closeTimeHour: 22,
  closeTimeMinutes: 30,
  googleMapsUrl: "https://maps.google.com/?q=Blast+Cafe+Royapettah+Chennai+Old+VM+St+Tamil+Nadu+600014",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.812356763428!2d80.2589004!3d13.0487002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526639c0000001%3A0x88981290382348!2sBlast%20Cafe!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
};

export const MENU_ITEMS: MenuItem[] = [
  // 1. Signature Fried Chicken
  {
    id: 'fried-chicken-crispy-bucket',
    name: 'Blast Signature Fried Chicken (4 Pcs)',
    category: 'fried-chicken',
    categoryLabel: 'Fried Chicken',
    description: 'Crispy, juicy chicken drumsticks and thighs with our proprietary 12-spice fiery seasoned coating. Golden crunch outside, tender & steaming inside.',
    price: 269,
    originalPrice: 320,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    tags: ['Bestseller', 'Signature Crunch'],
    spiceLevel: 'spicy',
    isBestseller: true,
    isSignature: true,
    portionSize: '4 Large Pieces + Garlic Mayo Dip',
    customizationOptions: [
      {
        name: 'Spice Blend',
        choices: [
          { label: 'Classic Crunchy (Mild)', price: 0 },
          { label: 'Hot & Fiery (Spicy)', price: 0 },
          { label: 'Nashville Ghost Blast (Extra Hot 🔥)', price: 20 }
        ]
      },
      {
        name: 'Extra Dip',
        choices: [
          { label: 'Smoky Blast Mayo', price: 25 },
          { label: 'Spicy Peri Peri Dip', price: 25 },
          { label: 'Cheesy Jalapeño Dip', price: 30 }
        ]
      }
    ]
  },
  {
    id: 'fried-chicken-tenders',
    name: 'Fiery Boneless Chicken Tenders (6 Pcs)',
    category: 'fried-chicken',
    categoryLabel: 'Fried Chicken',
    description: '100% whole chicken breast strips, marinated in buttermilk, double-dusted and deep-fried to crispy perfection. Served with signature honey-mustard blast sauce.',
    price: 229,
    originalPrice: 260,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    tags: ['Boneless', 'High Protein'],
    spiceLevel: 'fiery',
    isBestseller: true,
    portionSize: '6 Crispy Tenders + 2 Dips'
  },
  {
    id: 'fried-chicken-wings-blast',
    name: 'Blasted Hot Wings (6 Pcs)',
    category: 'fried-chicken',
    categoryLabel: 'Fried Chicken',
    description: 'Crispy fried wings tossed in sizzling butter chili glaze or Nashville dry spice rub. Finger-licking indulgence.',
    price: 219,
    image: 'https://images.unsplash.com/photo-1527477321055-43615b6294e5?auto=format&fit=crop&w=800&q=80',
    tags: ['Hot & Saucy'],
    spiceLevel: 'extra-blast',
    portionSize: '6 Wings'
  },

  // 2. Nashville & Loaded Fries
  {
    id: 'nashville-loaded-fries',
    name: 'Signature Nashville Loaded Fries',
    category: 'loaded-fries',
    categoryLabel: 'Loaded Fries',
    description: 'A spicy, indulgent signature option! Freshly double-fried potato fries loaded with fiery spiced chicken chunks, hot Nashville chili dust, jalapeño cheese lava, and scallions.',
    price: 219,
    originalPrice: 250,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    tags: ['Must Try ⭐', 'House Special'],
    spiceLevel: 'extra-blast',
    isBestseller: true,
    isSignature: true,
    portionSize: 'Generous Sharing Box (Serves 2)'
  },
  {
    id: 'blast-cheesy-chicken-fries',
    name: 'Blast Cheesy Chicken Loaded Fries',
    category: 'loaded-fries',
    categoryLabel: 'Loaded Fries',
    description: 'Crispy golden fries smothered in creamy cheddar cheese sauce, BBQ shredded chicken, pickled jalapeños and crispy fried onions.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    tags: ['Creamy & Loaded'],
    spiceLevel: 'mild',
    portionSize: 'Large Box'
  },
  {
    id: 'peri-peri-crinkle-fries',
    name: 'Peri Peri Crispy Crinkle Fries',
    category: 'loaded-fries',
    categoryLabel: 'Loaded Fries',
    description: 'Golden, crispy crinkle-cut fries generously tossed in our special Royapettah fiery peri-peri spice dust.',
    price: 129,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    tags: ['Crunchy Classic'],
    spiceLevel: 'spicy',
    portionSize: 'Regular / Large'
  },

  // 3. Blast Burgers
  {
    id: 'blast-monster-chicken-burger',
    name: 'The Blast Monster Chicken Burger',
    category: 'burgers',
    categoryLabel: 'Blast Burgers',
    description: 'A colossal crispy whole fried chicken thigh patty, layered with double melted cheddar, creamy jalapeño blast sauce, crunchy cabbage slaw on a toasted butter brioche bun.',
    price: 249,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    tags: ['Bestseller', 'Double Crunch'],
    spiceLevel: 'fiery',
    isBestseller: true,
    isSignature: true,
    portionSize: '1 Giant Burger + Peri Fries'
  },
  {
    id: 'creamy-classic-chicken-burger',
    name: 'Creamy Classic Crunch Burger',
    category: 'burgers',
    categoryLabel: 'Blast Burgers',
    description: 'Juicy golden fried chicken breast, cool mayo, fresh crisp iceberg lettuce, and melted cheese in a soft sesame bun.',
    price: 189,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    tags: ['Mild & Creamy'],
    spiceLevel: 'mild',
    portionSize: '1 Burger'
  },
  {
    id: 'nashville-hot-fire-burger',
    name: 'Nashville Hot Fire Burger 🔥',
    category: 'burgers',
    categoryLabel: 'Blast Burgers',
    description: 'Dipped in scorching Nashville spiced chili oil, dusted with cayenne pepper rub, topped with crunchy dill pickles and fiery blast mayo.',
    price: 239,
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=800&q=80',
    tags: ['Extreme Heat 🔥'],
    spiceLevel: 'extra-blast',
    portionSize: '1 Hot Burger'
  },

  // 4. Popcorn Chicken & Bites
  {
    id: 'popcorn-chicken-jumbo',
    name: 'Blast Popcorn Chicken (Jumbo Tub)',
    category: 'popcorn',
    categoryLabel: 'Popcorn Chicken',
    description: 'Bite-sized tender chicken cubes seasoned with garlic, black pepper and spicy herbs, fried until super crunchy. Addictive snacking for the squad.',
    price: 179,
    originalPrice: 210,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=800&q=80',
    tags: ['Fan Favourite', 'Perfect For Sharing'],
    spiceLevel: 'spicy',
    isBestseller: true,
    portionSize: '250g Jumbo Tub'
  },
  {
    id: 'cheese-poppers-chicken',
    name: 'Chicken & Mozzarella Blast Bombs',
    category: 'popcorn',
    categoryLabel: 'Popcorn Chicken',
    description: 'Crispy molten cheese and minced spiced chicken balls that explode with melted mozzarella with every bite.',
    price: 189,
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=80',
    tags: ['Cheese Pull'],
    spiceLevel: 'mild',
    portionSize: '6 Stuffed Bombs'
  },

  // 5. Chicken Pizza
  {
    id: 'fiery-chicken-loaded-pizza',
    name: 'Fiery Peri-Peri Chicken Pizza (8" Personal / 10" Regular)',
    category: 'pizza',
    categoryLabel: 'Chicken Pizza',
    description: 'Hand-tossed crust loaded with 100% mozzarella cheese, roasted spiced chicken tikka chunks, sliced onions, capsicum, and a fiery blast swirl.',
    price: 259,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    tags: ['Cheesy Indulgence'],
    spiceLevel: 'fiery',
    isBestseller: true,
    portionSize: '8" Crispy Crust Pizza'
  },
  {
    id: 'bbq-chicken-cheddar-pizza',
    name: 'Smoky BBQ Chicken Blast Pizza',
    category: 'pizza',
    categoryLabel: 'Chicken Pizza',
    description: 'Topped with sweet smoky BBQ chicken, caramelized onions, sweetcorn, and a double layer of mozzarella and cheddar blend.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    tags: ['Smoky BBQ'],
    spiceLevel: 'mild',
    portionSize: '8" Pizza'
  },

  // 6. Indulgent Shakes & Mojitos
  {
    id: 'lotus-biscoff-shake',
    name: 'Thick Lotus Biscoff Milkshake',
    category: 'shakes',
    categoryLabel: 'Indulgent Shakes',
    description: 'Creamy, indulgent and packed with authentic Belgian Lotus Biscoff spread, crushed caramelized biscuits, vanilla soft-serve and whipped cream peak.',
    price: 169,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    tags: ['Must Try ⭐', 'Decadent'],
    isBestseller: true,
    isSignature: true,
    isVeg: true,
    portionSize: '350ml Tall Chilled Jar'
  },
  {
    id: 'choco-blast-oreo-shake',
    name: 'Oreo Fudge Blast Shake',
    category: 'shakes',
    categoryLabel: 'Indulgent Shakes',
    description: 'Heavy Belgian chocolate blend loaded with crunchy Oreo cookie chunks, chocolate drizzle and rich whipped cream.',
    price: 159,
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    tags: ['Chocolate Lovers'],
    isVeg: true,
    portionSize: '350ml Tall Jar'
  },
  {
    id: 'blue-ocean-mojito',
    name: 'Electric Blue Blast Mojito',
    category: 'mojitos',
    categoryLabel: 'Mojitos & Coolers',
    description: 'Refreshing fruity blue curacao, muddled fresh mint leaves, zesty lemon wedges and sparkling fizz to instantly cool down the heat.',
    price: 119,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    tags: ['Refreshing Heat Buster'],
    isVeg: true,
    portionSize: '350ml Iced Glass'
  },
  {
    id: 'passion-mint-mojito',
    name: 'Passion Fruit Mint Blast Mojito',
    category: 'mojitos',
    categoryLabel: 'Mojitos & Coolers',
    description: 'Tropical passion fruit pulp, crushed fresh garden mint, tangy lime juice and chilled soda on crushed ice.',
    price: 119,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    tags: ['Tropical Zest'],
    isVeg: true,
    portionSize: '350ml Iced Glass'
  }
];

export const COMBO_DEALS: ComboDeal[] = [
  {
    id: 'combo-burger-fries-shake',
    title: 'BURGER + FRIES + SHAKE',
    badge: 'SAVE ₹90',
    subtitle: 'A satisfying everyday hunger blast',
    description: '1 Blast Monster Chicken Burger + 1 Peri Peri Crinkle Fries + 1 Thick Lotus Biscoff Shake (or choice of Mojito).',
    itemsIncluded: [
      '1x Blast Monster Burger',
      '1x Peri Peri Crinkle Fries',
      '1x Lotus Biscoff Shake',
      '1x Smoky Mayo Dip'
    ],
    price: 389,
    originalPrice: 479,
    discountPercentage: 19,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80',
    serves: '1–2 Persons',
    popularFor: 'Solo Indulgence & Dates'
  },
  {
    id: 'combo-chicken-feast',
    title: 'THE ROYAPETTAH CHICKEN FEAST',
    badge: 'HOT DEAL 🔥',
    subtitle: 'For serious fried chicken cravings',
    description: '4 Pcs Crispy Fried Chicken + 6 Pcs Boneless Tenders + 1 Jumbo Popcorn Tub + 2 Large Dips + 2 Electric Mojitos.',
    itemsIncluded: [
      '4x Fried Chicken Pieces',
      '6x Boneless Fiery Tenders',
      '1x Jumbo Popcorn Chicken Tub',
      '2x Electric Blue Mojitos',
      '2x Blast Dips'
    ],
    price: 649,
    originalPrice: 799,
    discountPercentage: 20,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    serves: '2–3 Persons',
    popularFor: 'Group Cravings & Match Nights'
  },
  {
    id: 'combo-loaded-duo',
    title: 'NASHVILLE LOADED TWIN COMBO',
    badge: 'TOP SELLER',
    subtitle: 'Perfect combinations for sharing',
    description: '1 Signature Nashville Loaded Fries + 1 Fiery Chicken Pizza (8") + 2 Chilled Lotus Biscoff Shakes.',
    itemsIncluded: [
      '1x Nashville Loaded Fries (Sharing Box)',
      '1x Fiery Peri Peri Pizza 8"',
      '2x Lotus Biscoff Shakes'
    ],
    price: 579,
    originalPrice: 699,
    discountPercentage: 17,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    serves: '2 Persons',
    popularFor: 'Friends Hangout'
  },
  {
    id: 'combo-loyalty-pass',
    title: 'BLAST PASS & LOYALTY REWARDS',
    badge: 'VIP PERKS',
    subtitle: 'Come back for more and get rewarded',
    description: 'Collect Blast Stamps on every ₹250 spend. 5th visit gets Free Loaded Fries, 10th visit gets Free Chicken Bucket!',
    itemsIncluded: [
      'Instant ₹50 Off on 1st Online Order',
      'Free Nashville Fries Upgrade',
      'Free Biscoff Shake on Birthdays',
      'Exclusive Secret Menu Drops'
    ],
    price: 0,
    originalPrice: 200,
    discountPercentage: 100,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    serves: 'All Regulars',
    popularFor: 'Loyalty Program'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Karthik Ramanathan',
    rating: 5,
    date: '3 days ago',
    comment: 'Nice ambiance with good and quality food. Must try Nashville loaded fries! The spice hit is unreal and chicken is super tender.',
    avatarBg: 'bg-orange-500',
    favoriteDish: 'Nashville Loaded Fries',
    isVerifiedGoogle: true,
    location: 'Royapettah, Chennai'
  },
  {
    id: 'rev-2',
    author: 'Priya Sundar',
    rating: 5,
    date: '1 week ago',
    comment: 'The food quality is very good and loaded fries is freshly made every single time. Portions are huge for the price, easily ₹250-300 per head.',
    avatarBg: 'bg-red-500',
    favoriteDish: 'Cheesy Chicken Fries & Tenders',
    isVerifiedGoogle: true,
    location: 'Mylapore'
  },
  {
    id: 'rev-3',
    author: 'Mohammed Rizwan',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Awesome experience here — creamy burgers and Lotus Biscoff milkshake! Chicken is crispy outside and not oily. My go-to evening spot in Royapettah.',
    avatarBg: 'bg-yellow-500',
    favoriteDish: 'Blast Monster Burger & Biscoff Shake',
    isVerifiedGoogle: true,
    location: 'Balaji Nagar'
  },
  {
    id: 'rev-4',
    author: 'Divya Bharathi',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Staff were friendly and service was fast. Freshly prepared piping hot food. The popcorn chicken jumbo bucket was vanished in minutes!',
    avatarBg: 'bg-amber-600',
    favoriteDish: 'Popcorn Chicken & Blue Mojito',
    isVerifiedGoogle: true,
    location: 'Gopalapuram'
  },
  {
    id: 'rev-5',
    author: 'Arun Vignesh',
    rating: 5,
    date: '1 month ago',
    comment: 'Underrated gem in Old VM Street! Easily beats big fast food chains in both crispiness and flavour. 4.9 rating is totally deserved.',
    avatarBg: 'bg-orange-600',
    favoriteDish: 'Blast Fried Chicken Bucket (4 Pcs)',
    isVerifiedGoogle: true,
    location: 'Chennai'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Fiery Crispy Fried Chicken',
    category: 'chicken',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
    caption: '12-Spice proprietary crispy battered chicken, fresh from the fryer.',
    tag: 'Signature'
  },
  {
    id: 'gal-2',
    title: 'Nashville Hot Loaded Fries',
    category: 'fries',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
    caption: 'Loaded with melted cheddar, jalapeños, crispy chicken chunks & hot peri drizzle.',
    tag: 'Fan Fav'
  },
  {
    id: 'gal-3',
    title: 'Blast Monster Brioche Burger',
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
    caption: 'Towering double-crunch chicken patty with melted cheese and spicy slaw.',
    tag: 'Indulgent'
  },
  {
    id: 'gal-4',
    title: 'Thick Lotus Biscoff Milkshake',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
    caption: 'Authentic Belgian Biscoff spread and biscuit crumble peak.',
    tag: 'Dessert'
  },
  {
    id: 'gal-5',
    title: 'Golden Popcorn Chicken Basket',
    category: 'chicken',
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
    caption: 'Bite-sized seasoned crunch ready for dipping.',
    tag: 'Snack'
  },
  {
    id: 'gal-6',
    title: 'Electric Blue & Passion Mojitos',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
    caption: 'Iced sparkling refreshments to counter the spice heat.',
    tag: 'Coolers'
  },
  {
    id: 'gal-7',
    title: 'Royapettah Cafe Vibe & Takeaway',
    category: 'vibe',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
    caption: 'Casual, energetic hangout with hot fast takeout boxes ready on Old VM St.',
    tag: 'Royapettah Spot'
  },
  {
    id: 'gal-8',
    title: 'Cheesy Fiery Chicken Pizza',
    category: 'chicken',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
    caption: 'Molten cheese pull topped with spiced chicken tikka and jalapeños.',
    tag: 'Hot & Fresh'
  }
];
