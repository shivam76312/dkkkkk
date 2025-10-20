import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, CartItemWithProduct, Product } from '@/types';
import { getCart, setCart, getProductById } from '@/lib/storage';
import { toast } from 'sonner';

interface CartContextType {
  cart: CartItem[];
  cartWithProducts: CartItemWithProduct[];
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCartState] = useState<CartItem[]>([]);

  useEffect(() => {
    // Load cart on mount
    const savedCart = getCart();
    setCartState(savedCart);
  }, []);

  const saveCart = (newCart: CartItem[]) => {
    setCartState(newCart);
    setCart(newCart);
  };

  const addToCart = (productId: string, quantity: number = 1) => {
    const product = getProductById(productId);
    if (!product) {
      toast.error('Product not found');
      return;
    }

    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > product.quantity) {
        toast.error('Not enough stock available');
        return;
      }
      updateQuantity(productId, newQuantity);
    } else {
      if (quantity > product.quantity) {
        toast.error('Not enough stock available');
        return;
      }
      const newCart = [...cart, { productId, quantity }];
      saveCart(newCart);
      toast.success('Added to cart!');
    }
  };

  const removeFromCart = (productId: string) => {
    const newCart = cart.filter(item => item.productId !== productId);
    saveCart(newCart);
    toast.success('Removed from cart');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const product = getProductById(productId);
    if (product && quantity > product.quantity) {
      toast.error('Not enough stock available');
      return;
    }

    const newCart = cart.map(item =>
      item.productId === productId ? { ...item, quantity } : item
    );
    saveCart(newCart);
  };

  const clearCart = () => {
    saveCart([]);
    toast.success('Cart cleared');
  };

  // Compute cart with product details
  const cartWithProducts: CartItemWithProduct[] = cart.map(item => {
    const product = getProductById(item.productId);
    return {
      ...item,
      product: product!,
    };
  }).filter(item => item.product); // Filter out items where product no longer exists

  const cartTotal = cartWithProducts.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartWithProducts,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
