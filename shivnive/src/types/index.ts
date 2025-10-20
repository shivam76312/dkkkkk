// Core types for Agro Vision 360

export type UserRole = 'farmer' | 'buyer' | 'expert';

export interface User {
  id: string;
  email: string;
  password: string; // In production, this would be hashed server-side
  role: UserRole;
  name: string;
  phone?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  location: string;
  quantity: number;
  unit: string;
  image: string;
  farmerId: string;
  farmerName: string;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CartItemWithProduct extends CartItem {
  product: Product;
}

export interface Address {
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
}

export type PaymentMethod = 'upi' | 'card' | 'cod';

export interface Order {
  id: string;
  userId: string;
  items: CartItemWithProduct[];
  total: number;
  address: Address;
  paymentMethod: PaymentMethod;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}
