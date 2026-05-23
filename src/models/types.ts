export type ProductCategory = 'Electronics' | 'Books' | 'Home' | 'Clothing' | 'Sports';

export type SearchCategory = ProductCategory | 'All';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
}

export interface CartItem {
  product: Product;
  amount: number;
}

export interface SearchParams {
  query: string;
  category: SearchCategory;
  maxPrice: number | null;
}

export interface OrderDetails {
  personName: string;
  deliveryAddress: string;
  email: string;
  comment?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  details: OrderDetails;
  total: number;
  createdAt: Date;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}