export type CategoryName =
  | 'Electronics'
  | "Men's Fashion"
  | "Women's Fashion"
  | 'Footwear'
  | 'Beauty and Skincare'
  | 'Home and Kitchen'
  | 'Sports and Fitness'
  | 'Books'
  | 'Accessories';

export type ProductTag = 'deal' | 'trending' | 'bestseller' | 'new';

export type VisualType =
  | 'headphones'
  | 'laptop'
  | 'smartwatch'
  | 'camera'
  | 'keyboard'
  | 'blazer'
  | 'shirt'
  | 'hoodie'
  | 'trousers'
  | 'dress'
  | 'coat'
  | 'cardigan'
  | 'sneaker'
  | 'boot'
  | 'loafer'
  | 'serum'
  | 'cream'
  | 'sunscreen'
  | 'lipstick'
  | 'espresso'
  | 'appliance'
  | 'tableware'
  | 'lamp'
  | 'yogamat'
  | 'dumbbell'
  | 'bottle'
  | 'book'
  | 'watch'
  | 'backpack'
  | 'sunglasses';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryName;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  description: string;
  highlights: string[];
  specs: Record<string, string>;
  imageUrl?: string;
  visualType: VisualType;
  accentHex: string;
  tags: ProductTag[];
  inStock: boolean;
  variants?: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedVariant?: string;
}

export interface DemoUser {
  name: string;
  email: string;
  joinedAt: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    brand: string;
    price: number;
    quantity: number;
    selectedVariant?: string;
  }>;
  subtotal: number;
  discountSaved: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
}
