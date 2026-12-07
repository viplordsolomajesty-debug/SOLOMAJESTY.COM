export type ProductCategory = 'Tailoring' | 'Outerwear' | 'Footwear' | 'Horology';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  brand: string;
  name: string;
  category: ProductCategory;
  priceUsd: number;
  origin: string;
  availability: 'In Stock' | 'Limited Allocation';
  image: string;
  imageFocus?: 'center' | 'top';
  shortMaterial: string;
  description: string;
  sizes: string[];
  sizeGuideLabel: string;
  specs: ProductSpec[];
}

export interface HouseProfile {
  name: string;
  city: string;
  founded: string;
  specialty: string;
}

export interface CartItem {
  cartKey: string;
  product: Product;
  size: string;
  quantity: number;
  tailoringNote: string;
}

export type PaymentMethod = 'card' | 'wire' | 'cod';

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  cityPostal: string;
  country: string;
  paymentMethod: PaymentMethod;
  currency: CurrencyCode;
  subtotalUsd: number;
  shippingUsd: number;
  totalUsd: number;
  items: CartItem[];
}
