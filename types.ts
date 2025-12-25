
export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  unit: string;
  category: string;
  subCategory?: string;
  description: string;
  discount?: string;
  specialTag?: 'Best Seller' | 'Hot Deal' | 'Limited Offer' | 'Trending' | 'None';
  stockStatus?: 'In Stock' | 'Out of Stock';
}

export interface Banner {
  id: string;
  imageUrl: string;
  title?: string;
  active: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  isAdmin: boolean;
  address?: Address;
}

export interface Address {
  name: string;
  phone: string;
  street: string;
  city: string;
  zip: string;
  type: 'Home' | 'Work' | 'Other';
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Confirmed' | 'Packaging' | 'Out for Delivery' | 'Delivered' | 'Cancelled' | 'Returned';
  date: string;
  address: Address;
  paymentMethod: 'upi' | 'cod' | 'card';
  paymentId?: string;
  deliveryBoyName?: string;
  deliveryBoyPhone?: string;
}

export type ScreenName = 
  | 'Splash'
  | 'Onboarding'
  | 'Auth'
  | 'Home' 
  | 'Categories'
  | 'ProductList'
  | 'ProductDetails' 
  | 'Cart' 
  | 'Profile'
  | 'Orders'
  | 'Address' 
  | 'OrderSummary' 
  | 'Tracking' 
  | 'Admin'
  | 'About'
  | 'PrivacyPolicy'
  | 'TermsAndConditions'
  | 'ContactUs'
  | 'RefundPolicy'
  | 'FAQ'
  | 'DeliveryPolicy';
