export type SpiceLevel = 'mild' | 'spicy' | 'fiery' | 'extra-blast';

export interface MenuItem {
  id: string;
  name: string;
  category: 'fried-chicken' | 'burgers' | 'loaded-fries' | 'pizza' | 'popcorn' | 'shakes' | 'mojitos' | 'combos';
  categoryLabel: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  tags?: string[];
  spiceLevel?: SpiceLevel;
  isBestseller?: boolean;
  isSignature?: boolean;
  isVeg?: boolean;
  portionSize?: string;
  calories?: string;
  customizationOptions?: {
    name: string;
    choices: { label: string; price: number }[];
  }[];
}

export interface ComboDeal {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  description: string;
  itemsIncluded: string[];
  price: number;
  originalPrice: number;
  discountPercentage: number;
  image: string;
  serves: string;
  popularFor: string;
}

export interface CartItem {
  id: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  spiceLevel?: SpiceLevel;
  selectedOptions?: string[];
  notes?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  avatarBg: string;
  favoriteDish: string;
  isVerifiedGoogle: boolean;
  location: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'chicken' | 'fries' | 'burgers' | 'drinks' | 'vibe';
  image: string;
  aspect: 'tall' | 'wide' | 'square';
  caption: string;
  tag: string;
}

export interface StoreInfo {
  name: string;
  tagline: string;
  address: string;
  area: string;
  city: string;
  pincode: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  rating: number;
  totalReviews: number;
  priceRange: string;
  hours: string;
  openTimeHour: number; // 24h format
  closeTimeHour: number; // 24h format
  closeTimeMinutes: number;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
}
