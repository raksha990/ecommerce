import { Product, Category, Coupon, Order, User, AdminStats } from '../types';
import { products as initialProducts } from '../data/products';
import { categories as initialCategories } from '../data/categories';
import { coupons as initialCoupons } from '../data/coupons';
import { initialUsers } from '../data/users';
import { initialOrders } from '../data/orders';

// Local Storage Helper Functions for Persistence
function getStoredProducts(): Product[] {
  try {
    const saved = localStorage.getItem('aurashop_products');
    if (saved) return JSON.parse(saved);
  } catch {}
  return initialProducts;
}

function setStoredProducts(prods: Product[]) {
  localStorage.setItem('aurashop_products', JSON.stringify(prods));
}

function getStoredCategories(): Category[] {
  try {
    const saved = localStorage.getItem('aurashop_categories');
    if (saved) return JSON.parse(saved);
  } catch {}
  return initialCategories;
}

function setStoredCategories(cats: Category[]) {
  localStorage.setItem('aurashop_categories', JSON.stringify(cats));
}

function getStoredCoupons(): Coupon[] {
  try {
    const saved = localStorage.getItem('aurashop_coupons');
    if (saved) return JSON.parse(saved);
  } catch {}
  return initialCoupons;
}

function setStoredCoupons(coups: Coupon[]) {
  localStorage.setItem('aurashop_coupons', JSON.stringify(coups));
}

function getStoredUsers(): User[] {
  try {
    const saved = localStorage.getItem('aurashop_users');
    if (saved) return JSON.parse(saved);
  } catch {}
  return initialUsers;
}

function setStoredUsers(users: User[]) {
  localStorage.setItem('aurashop_users', JSON.stringify(users));
}

function getStoredOrders(): Order[] {
  try {
    const saved = localStorage.getItem('aurashop_orders');
    if (saved) return JSON.parse(saved);
  } catch {}
  return initialOrders;
}

function setStoredOrders(orders: Order[]) {
  localStorage.setItem('aurashop_orders', JSON.stringify(orders));
}

function getCurrentUser(): User | null {
  try {
    const saved = localStorage.getItem('aurashop_current_user');
    if (saved) return JSON.parse(saved);
  } catch {}
  return getStoredUsers()[1] || getStoredUsers()[0] || null;
}

function setCurrentUser(user: User | null) {
  if (user) {
    localStorage.setItem('aurashop_current_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('aurashop_current_user');
  }
}

// Client-side API Service (No backend required)
export const api = {
  // Auth Operations
  async login(email: string, _password?: string) {
    const users = getStoredUsers();
    let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      // Auto-login or create if not found for seamless testing
      const isAdmin = email.toLowerCase().includes('admin');
      user = {
        id: `usr_${Date.now()}`,
        name: isAdmin ? 'Admin Manager' : email.split('@')[0],
        email: email,
        role: isAdmin ? 'admin' : 'user',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
        phone: '+1 (555) 000-1122',
        addresses: [],
        createdAt: new Date().toISOString(),
      };
      users.push(user);
      setStoredUsers(users);
    }

    if (user.isBlocked) {
      throw new Error('Your account has been suspended. Please contact support.');
    }

    const token = `token_mock_${user.id}_${Date.now()}`;
    localStorage.setItem('token', token);
    setCurrentUser(user);

    return { token, user, message: 'Login successful' };
  },

  async register(name: string, email: string, _password?: string) {
    const users = getStoredUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('User with this email already exists.');
    }

    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      role: 'user',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250`,
      phone: '',
      addresses: [],
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    setStoredUsers(users);

    const token = `token_mock_${newUser.id}_${Date.now()}`;
    localStorage.setItem('token', token);
    setCurrentUser(newUser);

    return { token, user: newUser, message: 'Registration successful' };
  },

  async getMe() {
    const user = getCurrentUser();
    if (!user) {
      throw new Error('Not authenticated');
    }
    return { user };
  },

  async updateProfile(data: { name?: string; phone?: string; avatar?: string }) {
    const user = getCurrentUser();
    if (!user) throw new Error('Not authenticated');

    const updatedUser = { ...user, ...data };
    setCurrentUser(updatedUser);

    const users = getStoredUsers().map(u => (u.id === user.id ? updatedUser : u));
    setStoredUsers(users);

    return { user: updatedUser, message: 'Profile updated successfully' };
  },

  async changePassword(_currentPassword: string, _newPassword: string) {
    return { message: 'Password updated successfully' };
  },

  async forgotPassword(_email: string) {
    return { message: 'Password reset link sent to your email.' };
  },

  async addAddress(addressData: any) {
    const user = getCurrentUser();
    if (!user) throw new Error('Not authenticated');

    const userAddresses = user.addresses || [];
    const newAddress = {
      id: `addr_${Date.now()}`,
      ...addressData,
      isDefault: addressData.isDefault || userAddresses.length === 0,
    };

    const updatedAddresses = [...userAddresses, newAddress];
    const updatedUser = { ...user, addresses: updatedAddresses };

    setCurrentUser(updatedUser);
    const users = getStoredUsers().map(u => (u.id === user.id ? updatedUser : u));
    setStoredUsers(users);

    return { address: newAddress, addresses: updatedAddresses };
  },

  async deleteAddress(id: string) {
    const user = getCurrentUser();
    if (!user) throw new Error('Not authenticated');

    const userAddresses = user.addresses || [];
    const updatedAddresses = userAddresses.filter(a => a.id !== id);
    const updatedUser = { ...user, addresses: updatedAddresses };

    setCurrentUser(updatedUser);
    const users = getStoredUsers().map(u => (u.id === user.id ? updatedUser : u));
    setStoredUsers(users);

    return { addresses: updatedAddresses, message: 'Address deleted' };
  },

  // Products Operations
  async getProducts(params?: Record<string, string | number | boolean>) {
    let prods = getStoredProducts();

    if (params) {
      const { search, category, brand, minPrice, maxPrice, rating, sortBy } = params;

      if (search && String(search).trim()) {
        const query = String(search).toLowerCase();
        prods = prods.filter(p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
        );
      }

      if (category && category !== 'All') {
        prods = prods.filter(p => p.category.toLowerCase() === String(category).toLowerCase());
      }

      if (brand && brand !== 'All') {
        prods = prods.filter(p => p.brand.toLowerCase() === String(brand).toLowerCase());
      }

      if (minPrice !== undefined && minPrice !== '') {
        prods = prods.filter(p => p.price >= Number(minPrice));
      }

      if (maxPrice !== undefined && maxPrice !== '') {
        prods = prods.filter(p => p.price <= Number(maxPrice));
      }

      if (rating !== undefined && Number(rating) > 0) {
        prods = prods.filter(p => p.rating >= Number(rating));
      }

      if (sortBy) {
        prods = [...prods];
        if (sortBy === 'price-low') {
          prods.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
          prods.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
          prods.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === 'newest') {
          prods.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        } else if (sortBy === 'featured') {
          prods.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        }
      }
    }

    return prods;
  },

  async getProductById(id: string) {
    const prods = getStoredProducts();
    const product = prods.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  async addReview(productId: string, rating: number, comment: string) {
    const prods = getStoredProducts();
    const index = prods.findIndex(p => p.id === productId);
    if (index === -1) throw new Error('Product not found');

    const currentUser = getCurrentUser();
    const newReview = {
      id: `rev_${Date.now()}`,
      userId: currentUser?.id || 'usr_anon',
      userName: currentUser?.name || 'Verified Buyer',
      userAvatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
      rating,
      comment,
      createdAt: new Date().toISOString(),
    };

    const reviews = [...(prods[index].reviews || []), newReview];
    const avgRating = Number((reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1));

    const updatedProduct = {
      ...prods[index],
      reviews,
      rating: avgRating,
      reviewCount: reviews.length,
    };

    prods[index] = updatedProduct;
    setStoredProducts(prods);

    return { review: newReview, product: updatedProduct };
  },

  // Admin Product Management
  async createProduct(productData: Partial<Product>) {
    const prods = getStoredProducts();
    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      name: productData.name || 'New Product',
      description: productData.description || '',
      price: productData.price || 0,
      originalPrice: productData.originalPrice,
      images: productData.images && productData.images.length > 0
        ? productData.images
        : ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800'],
      category: productData.category || 'Electronics',
      brand: productData.brand || 'AuraBrand',
      stock: productData.stock || 10,
      rating: 5.0,
      reviewCount: 0,
      sizes: productData.sizes,
      colors: productData.colors,
      isFeatured: productData.isFeatured || false,
      isNewArrival: true,
      isBestSeller: false,
      reviews: [],
      createdAt: new Date().toISOString(),
    };

    prods.unshift(newProduct);
    setStoredProducts(prods);
    return newProduct;
  },

  async updateProduct(id: string, productData: Partial<Product>) {
    const prods = getStoredProducts();
    const index = prods.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');

    const updated = { ...prods[index], ...productData };
    prods[index] = updated;
    setStoredProducts(prods);
    return updated;
  },

  async deleteProduct(id: string) {
    let prods = getStoredProducts();
    prods = prods.filter(p => p.id !== id);
    setStoredProducts(prods);
    return { message: 'Product deleted successfully' };
  },

  // Categories Operations
  async getCategories() {
    return getStoredCategories();
  },

  async createCategory(catData: Partial<Category>) {
    const cats = getStoredCategories();
    const newCat: Category = {
      id: `cat_${Date.now()}`,
      name: catData.name || 'New Category',
      slug: (catData.name || 'new-category').toLowerCase().replace(/\s+/g, '-'),
      image: catData.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
      description: catData.description || '',
    };
    cats.push(newCat);
    setStoredCategories(cats);
    return newCat;
  },

  async deleteCategory(id: string) {
    let cats = getStoredCategories();
    cats = cats.filter(c => c.id !== id);
    setStoredCategories(cats);
    return { message: 'Category deleted' };
  },

  // Coupons Operations
  async getCoupons() {
    return getStoredCoupons();
  },

  async validateCoupon(code: string, cartAmount: number) {
    const coupons = getStoredCoupons();
    const coupon = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase() && c.isActive);

    if (!coupon) {
      throw new Error('Invalid or expired coupon code.');
    }

    if (cartAmount < coupon.minOrderAmount) {
      throw new Error(`Minimum order amount for code "${coupon.code}" is $${coupon.minOrderAmount}`);
    }

    let discountAmount = (cartAmount * coupon.discountPercent) / 100;
    if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
      discountAmount = coupon.maxDiscount;
    }

    return { coupon, discountAmount: Number(discountAmount.toFixed(2)) };
  },

  async createCoupon(couponData: Partial<Coupon>) {
    const coupons = getStoredCoupons();
    const newCoupon: Coupon = {
      id: `coup_${Date.now()}`,
      code: (couponData.code || 'DISCOUNT10').toUpperCase(),
      discountPercent: couponData.discountPercent || 10,
      minOrderAmount: couponData.minOrderAmount || 0,
      maxDiscount: couponData.maxDiscount,
      validUntil: couponData.validUntil || '2028-12-31',
      isActive: true,
    };
    coupons.push(newCoupon);
    setStoredCoupons(coupons);
    return newCoupon;
  },

  async deleteCoupon(id: string) {
    let coupons = getStoredCoupons();
    coupons = coupons.filter(c => c.id !== id);
    setStoredCoupons(coupons);
    return { message: 'Coupon deleted' };
  },

  // Orders Operations
  async createOrder(orderData: any) {
    const orders = getStoredOrders();
    const currentUser = getCurrentUser();

    const newOrder: Order = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      userId: currentUser?.id || 'usr_guest',
      userName: orderData.shippingAddress?.fullName || currentUser?.name || 'Valued Customer',
      userEmail: currentUser?.email || 'customer@example.com',
      items: orderData.items || [],
      shippingAddress: orderData.shippingAddress,
      billingAddress: orderData.billingAddress || orderData.shippingAddress,
      subtotal: orderData.subtotal || 0,
      discount: orderData.discount || 0,
      couponCode: orderData.couponCode,
      gstAmount: orderData.gstAmount || 0,
      shippingCharge: orderData.shippingCharge || 0,
      totalAmount: orderData.totalAmount || 0,
      paymentMethod: orderData.paymentMethod || 'Razorpay',
      paymentStatus: 'Paid',
      orderStatus: 'Processing',
      trackingNumber: `TRK-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };

    orders.unshift(newOrder);
    setStoredOrders(orders);

    // Reduce stock for ordered items
    const prods = getStoredProducts();
    orderData.items?.forEach((item: any) => {
      const index = prods.findIndex(p => p.id === item.productId);
      if (index > -1) {
        prods[index].stock = Math.max(0, prods[index].stock - item.quantity);
      }
    });
    setStoredProducts(prods);

    return newOrder;
  },

  async getMyOrders() {
    const user = getCurrentUser();
    const orders = getStoredOrders();
    if (!user) return orders.slice(0, 2);
    return orders.filter(o => o.userId === user.id || o.userEmail === user.email);
  },

  async getOrderById(id: string) {
    const orders = getStoredOrders();
    const order = orders.find(o => o.id === id);
    if (!order) throw new Error('Order not found');
    return order;
  },

  async cancelOrder(id: string) {
    const orders = getStoredOrders();
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Order not found');

    orders[index].orderStatus = 'Cancelled';
    setStoredOrders(orders);
    return { message: 'Order cancelled successfully', order: orders[index] };
  },

  // Admin Analytics & Operations
  async getAdminStats() {
    const orders = getStoredOrders();
    const prods = getStoredProducts();
    const users = getStoredUsers();

    const totalRevenue = orders
      .filter(o => o.paymentStatus === 'Paid')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const totalOrders = orders.length;
    const totalProducts = prods.length;
    const totalUsers = users.length;

    return {
      totalRevenue: Number(totalRevenue.toFixed(2)),
      totalOrders,
      totalProducts,
      totalUsers,
      monthlySales: [
        { month: 'Jan', sales: 4200, orders: 12 },
        { month: 'Feb', sales: 5100, orders: 18 },
        { month: 'Mar', sales: 6800, orders: 24 },
        { month: 'Apr', sales: 7400, orders: 29 },
        { month: 'May', sales: 8900, orders: 35 },
        { month: 'Jun', sales: 11200, orders: 42 },
        { month: 'Jul', sales: Number(totalRevenue.toFixed(0)) || 14500, orders: totalOrders },
      ],
      topProducts: prods.slice(0, 4).map(p => ({
        name: p.name,
        salesCount: Math.floor(Math.random() * 50) + 10,
        revenue: Math.floor(p.price * 20),
      })),
      recentOrders: orders.slice(0, 5),
    } as AdminStats;
  },

  async getAdminOrders() {
    return getStoredOrders();
  },

  async updateOrderStatus(id: string, data: { orderStatus?: string; paymentStatus?: string; trackingNumber?: string }) {
    const orders = getStoredOrders();
    const index = orders.findIndex(o => o.id === id);
    if (index === -1) throw new Error('Order not found');

    if (data.orderStatus) orders[index].orderStatus = data.orderStatus as any;
    if (data.paymentStatus) orders[index].paymentStatus = data.paymentStatus as any;
    if (data.trackingNumber) orders[index].trackingNumber = data.trackingNumber;

    setStoredOrders(orders);
    return { message: 'Order updated', order: orders[index] };
  },

  async getUsers() {
    return getStoredUsers();
  },

  async toggleBlockUser(id: string) {
    const users = getStoredUsers();
    const index = users.findIndex(u => u.id === id);
    if (index === -1) throw new Error('User not found');

    users[index].isBlocked = !users[index].isBlocked;
    setStoredUsers(users);
    return { message: `User ${users[index].isBlocked ? 'blocked' : 'unblocked'}`, user: users[index] };
  },

  async deleteUser(id: string) {
    let users = getStoredUsers();
    users = users.filter(u => u.id !== id);
    setStoredUsers(users);
    return { message: 'User deleted' };
  },

  // Client-side Intelligent AI Assistant
  async sendAiMessage(message: string) {
    const lower = message.toLowerCase();
    const prods = getStoredProducts();

    if (lower.includes('headphone') || lower.includes('audio') || lower.includes('sound')) {
      const item = prods.find(p => p.id === 'prod_1') || prods[0];
      return {
        reply: `I highly recommend the **${item.name}** ($${item.price})! It features Active Noise Cancellation, 40h battery life, and soft memory foam cushions. Shall I add it to your cart?`
      };
    }

    if (lower.includes('watch') || lower.includes('smartwatch') || lower.includes('fitness')) {
      const item = prods.find(p => p.id === 'prod_2') || prods[1];
      return {
        reply: `Check out the **${item.name}** ($${item.price}). It comes with continuous ECG, dual-band GPS, titanium build, and 100m water resistance.`
      };
    }

    if (lower.includes('code') || lower.includes('coupon') || lower.includes('discount') || lower.includes('promo')) {
      return {
        reply: `You can use promo code **WELCOME20** at checkout for **20% off** your order (Min order $50)! We also have **SUMMER15** for 15% off.`
      };
    }

    if (lower.includes('ship') || lower.includes('delivery')) {
      return {
        reply: `We offer **Free Express Shipping** on all orders over $150! Standard orders typically arrive in 3-5 business days with full real-time package tracking.`
      };
    }

    // Default intelligent match
    const matched = prods.filter(p =>
      p.name.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower) ||
      p.description.toLowerCase().includes(lower)
    );

    if (matched.length > 0) {
      const p = matched[0];
      return {
        reply: `I found **${p.name}** under ${p.category} for $${p.price}! It has a ${p.rating}★ rating and is in stock (${p.stock} units left).`
      };
    }

    return {
      reply: `Welcome to AuraShop! I can help you find products, check current deals (try code **WELCOME20**), or provide recommendations. What are you shopping for today?`
    };
  }
};
