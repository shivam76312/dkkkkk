/**
 * LocalStorage management with Firebase migration hooks
 * 
 * This file provides localStorage-based persistence for demo purposes.
 * For production, uncomment the Firebase functions and replace localStorage calls.
 * 
 * TODO: Integrate Firebase Firestore for production
 * See firebase-config.sample.ts for setup instructions
 */

import { User, Product, Order, CartItem, Address, ContactMessage } from '@/types';

// Storage keys
const STORAGE_KEYS = {
  USERS: 'av360_users',
  CURRENT_USER: 'av360_current',
  PRODUCTS: 'av360_products',
  CART: 'av360_cart',
  ORDERS: 'av360_orders',
  ADDRESS: 'av360_address',
  MESSAGES: 'av360_messages',
} as const;

// Initialize demo data
export const initializeDemoData = () => {
  // Seed default users if not exist
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const demoUsers: User[] = [
      {
        id: 'farmer1',
        email: 'farmer@av360.com',
        password: 'farmer123', // In production: hash this!
        role: 'farmer',
        name: 'Rajesh Kumar',
        phone: '+91-9876543210',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'buyer1',
        email: 'buyer@av360.com',
        password: 'buyer123',
        role: 'buyer',
        name: 'Priya Sharma',
        phone: '+91-9876543211',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'expert1',
        email: 'expert@av360.com',
        password: 'expert123',
        role: 'expert',
        name: 'Dr. Amit Patel',
        phone: '+91-9876543212',
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(demoUsers));
  }

  // Seed demo products
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    const demoProducts: Product[] = [
      {
        id: 'p1',
        name: 'Organic Rice (Basmati)',
        description: 'Premium quality organic basmati rice, directly from farm',
        price: 120,
        category: 'grains',
        location: 'Punjab',
        quantity: 500,
        unit: 'kg',
        image: '/placeholder.svg',
        farmerId: 'farmer1',
        farmerName: 'Rajesh Kumar',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'p2',
        name: 'Fresh Tomatoes',
        description: 'Farm-fresh red tomatoes, rich in nutrients',
        price: 40,
        category: 'vegetables',
        location: 'Maharashtra',
        quantity: 200,
        unit: 'kg',
        image: '/placeholder.svg',
        farmerId: 'farmer1',
        farmerName: 'Rajesh Kumar',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'p3',
        name: 'Organic Wheat',
        description: 'High-quality organic wheat flour',
        price: 35,
        category: 'grains',
        location: 'Haryana',
        quantity: 1000,
        unit: 'kg',
        image: '/placeholder.svg',
        farmerId: 'farmer1',
        farmerName: 'Rajesh Kumar',
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(demoProducts));
  }
};

// User operations
export const getUsers = (): User[] => {
  const data = localStorage.getItem(STORAGE_KEYS.USERS);
  return data ? JSON.parse(data) : [];
};

export const addUser = (user: User): void => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  // TODO: Firebase integration
  // syncToFirestore('users', user);
};

export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
};

export const setCurrentUser = (user: User | null): void => {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
};

// Product operations
export const getProducts = (): Product[] => {
  const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
  return data ? JSON.parse(data) : [];
};

export const addProduct = (product: Product): void => {
  const products = getProducts();
  products.push(product);
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  // TODO: Firebase integration
  // syncToFirestore('products', product);
};

export const getProductById = (id: string): Product | undefined => {
  return getProducts().find(p => p.id === id);
};

// Cart operations
export const getCart = (): CartItem[] => {
  const data = localStorage.getItem(STORAGE_KEYS.CART);
  return data ? JSON.parse(data) : [];
};

export const setCart = (cart: CartItem[]): void => {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
};

// Order operations
export const getOrders = (userId?: string): Order[] => {
  const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
  const orders: Order[] = data ? JSON.parse(data) : [];
  return userId ? orders.filter(o => o.userId === userId) : orders;
};

export const addOrder = (order: Order): void => {
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  // TODO: Firebase integration
  // syncToFirestore('orders', order);
};

// Address operations
export const getAddress = (): Address | null => {
  const data = localStorage.getItem(STORAGE_KEYS.ADDRESS);
  return data ? JSON.parse(data) : null;
};

export const setAddress = (address: Address): void => {
  localStorage.setItem(STORAGE_KEYS.ADDRESS, JSON.stringify(address));
};

// Contact messages
export const getMessages = (): ContactMessage[] => {
  const data = localStorage.getItem(STORAGE_KEYS.MESSAGES);
  return data ? JSON.parse(data) : [];
};

export const addMessage = (message: ContactMessage): void => {
  const messages = getMessages();
  messages.push(message);
  localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
};

/**
 * TODO: Firebase Integration Functions
 * 
 * Uncomment and use these functions when migrating to Firebase:
 * 
 * import { getFirestore, collection, addDoc, getDocs, query, where } from 'firebase/firestore';
 * import { app } from './firebase-config';
 * 
 * const db = getFirestore(app);
 * 
 * export const syncToFirestore = async (collectionName: string, data: any) => {
 *   try {
 *     await addDoc(collection(db, collectionName), {
 *       ...data,
 *       syncedAt: new Date().toISOString()
 *     });
 *   } catch (error) {
 *     console.error('Firestore sync error:', error);
 *   }
 * };
 * 
 * export const getFromFirestore = async (collectionName: string) => {
 *   try {
 *     const querySnapshot = await getDocs(collection(db, collectionName));
 *     return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
 *   } catch (error) {
 *     console.error('Firestore fetch error:', error);
 *     return [];
 *   }
 * };
 */
