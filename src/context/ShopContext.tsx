import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, WishlistItem, Coupon, FilterState } from '../types';
import { api } from '../services/api';

interface ToastInfo {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface ShopContextType {
  cart: CartItem[];
  wishlist: WishlistItem[];
  appliedCoupon: Coupon | null;
  discountAmount: number;
  recentlyViewed: Product[];
  quickViewProduct: Product | null;
  toasts: ToastInfo[];
  filters: FilterState;
  addToCart: (product: Product, quantity?: number, selectedSize?: string, selectedColor?: string) => void;
  removeFromCart: (productId: string, size?: string, color?: string) => void;
  updateCartQuantity: (productId: string, size: string | undefined, color: string | undefined, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (product: Product, size?: string, color?: string) => void;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
  addRecentlyViewed: (product: Product) => void;
  setQuickViewProduct: (product: Product | null) => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  updateFilters: (newFilters: Partial<FilterState>) => void;
  resetFilters: () => void;
  cartSubtotal: number;
  cartTotalCount: number;
}

const initialFilters: FilterState = {
  search: '',
  category: 'All',
  minPrice: 0,
  maxPrice: 1000,
  brand: 'All',
  rating: 0,
  sortBy: 'featured',
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('aurashop_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem('aurashop_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('aurashop_recent');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  useEffect(() => {
    localStorage.setItem('aurashop_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aurashop_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('aurashop_recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product: Product, quantity = 1, selectedSize?: string, selectedColor?: string) => {
    const size = selectedSize || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined);
    const color = selectedColor || (product.colors && product.colors.length > 0 ? product.colors[0] : undefined);

    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, selectedSize: size, selectedColor: color }];
      }
    });

    showToast(`Added "${product.name}" to cart`, 'success');
  };

  const removeFromCart = (productId: string, size?: string, color?: string) => {
    setCart(prev => prev.filter(item =>
      !(item.product.id === productId && item.selectedSize === size && item.selectedColor === color)
    ));
    showToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId: string, size: string | undefined, color: string | undefined, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart(prev =>
      prev.map(item => {
        if (item.product.id === productId && item.selectedSize === size && item.selectedColor === color) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setDiscountAmount(0);
  };

  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some(w => w.product.id === product.id);
    if (exists) {
      setWishlist(prev => prev.filter(w => w.product.id !== product.id));
      showToast('Removed from wishlist', 'info');
    } else {
      setWishlist(prev => [...prev, { product, addedAt: new Date().toISOString() }]);
      showToast('Saved to wishlist', 'success');
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(w => w.product.id === productId);
  };

  const moveWishlistToCart = (product: Product, size?: string, color?: string) => {
    addToCart(product, 1, size, color);
    setWishlist(prev => prev.filter(w => w.product.id !== product.id));
  };

  const applyCoupon = async (code: string): Promise<boolean> => {
    try {
      const res = await api.validateCoupon(code, cartSubtotal);
      setAppliedCoupon(res.coupon);
      setDiscountAmount(res.discountAmount);
      showToast(`Coupon "${res.coupon.code}" applied! Saved $${res.discountAmount}`, 'success');
      return true;
    } catch (err: any) {
      showToast(err.message || 'Invalid coupon code', 'error');
      setAppliedCoupon(null);
      setDiscountAmount(0);
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
    showToast('Coupon removed', 'info');
  };

  const addRecentlyViewed = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  };

  const updateFilters = (newFilters: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        appliedCoupon,
        discountAmount,
        recentlyViewed,
        quickViewProduct,
        toasts,
        filters,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        applyCoupon,
        removeCoupon,
        addRecentlyViewed,
        setQuickViewProduct,
        showToast,
        removeToast,
        updateFilters,
        resetFilters,
        cartSubtotal,
        cartTotalCount,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within a ShopProvider');
  return context;
};
