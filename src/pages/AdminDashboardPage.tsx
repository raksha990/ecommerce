import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import { Product, Order, User, AdminStats } from '../types';
import {
  ShieldAlert,
  BarChart3,
  Package,
  ShoppingBag,
  Users,
  Tag,
  Plus,
  Trash2,
  Edit,
  CheckCircle,
  XCircle,
  TrendingUp,
  DollarSign,
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useShop();

  const [activeTab, setActiveTab] = useState<'stats' | 'products' | 'orders' | 'users' | 'coupons'>('stats');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // New Product Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: 0,
    originalPrice: 0,
    category: 'Electronics',
    brand: 'AuraSound',
    stock: 20,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600'],
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'Silver'],
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
  });

  // New Coupon Form State
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponPercent, setNewCouponPercent] = useState(15);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, prodsRes, ordersRes, usersRes] = await Promise.all([
        api.getAdminStats(),
        api.getProducts(),
        api.getAdminOrders(),
        api.getUsers(),
      ]);
      setStats(statsRes);
      setProducts(prodsRes);
      setOrders(ordersRes);
      setUsers(usersRes);
    } catch (err: any) {
      showToast(err.message || 'Failed to load admin stats', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 my-12 space-y-4 max-w-md mx-auto">
        <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Admin Access Restricted</h2>
        <p className="text-xs text-slate-500">You must be logged in as an administrator to view this control panel.</p>
      </div>
    );
  }

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.updateProduct(editingProduct.id, productForm);
        showToast('Product updated successfully', 'success');
      } else {
        await api.createProduct(productForm as any);
        showToast('New product created', 'success');
      }
      setIsProductModalOpen(false);
      setEditingProduct(null);
      loadAdminData();
    } catch (err: any) {
      showToast(err.message || 'Failed to save product', 'error');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.deleteProduct(id);
      showToast('Product deleted', 'info');
      loadAdminData();
    } catch (err: any) {
      showToast(err.message || 'Failed to delete product', 'error');
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      await api.updateOrderStatus(orderId, { orderStatus: status });
      showToast(`Order status updated to ${status}`, 'success');
      loadAdminData();
    } catch (err: any) {
      showToast(err.message || 'Failed to update order status', 'error');
    }
  };

  const handleToggleUserBlock = async (userId: string) => {
    try {
      await api.toggleBlockUser(userId);
      showToast(`User status updated`, 'info');
      loadAdminData();
    } catch (err: any) {
      showToast(err.message || 'Failed to update user', 'error');
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode) return;
    try {
      await api.createCoupon({
        code: newCouponCode,
        discountPercent: newCouponPercent,
        minOrderAmount: 0,
        validUntil: '2026-12-31',
      });
      showToast(`Coupon ${newCouponCode} created!`, 'success');
      setNewCouponCode('');
      loadAdminData();
    } catch (err: any) {
      showToast(err.message || 'Failed to create coupon', 'error');
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-bold text-[10px] uppercase">
            Master Control Panel
          </span>
          <h1 className="text-2xl font-extrabold mt-1">AuraShop Admin Hub</h1>
          <p className="text-xs text-slate-400">Manage store inventory, client orders, users and marketing coupons</p>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-800 p-1.5 rounded-2xl border border-slate-700">
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 ${
              activeTab === 'stats' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Metrics</span>
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 ${
              activeTab === 'products' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Products ({products.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 ${
              activeTab === 'orders' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Orders ({orders.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 ${
              activeTab === 'users' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Users ({users.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('coupons')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1 ${
              activeTab === 'coupons' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            <span>Coupons</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1">
            <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Total Sales Revenue</p>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">${stats.totalRevenue.toFixed(2)}</p>
          </div>
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1">
            <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Total Orders</p>
            <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">{stats.totalOrders}</p>
          </div>
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1">
            <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Active Inventory</p>
            <p className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">{stats.totalProducts}</p>
          </div>
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1">
            <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider">Registered Clients</p>
            <p className="text-2xl font-extrabold text-amber-500">{stats.totalUsers}</p>
          </div>
        </div>
      )}

      {/* Tab: Products Management */}
      {activeTab === 'products' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Catalog Management</h2>
            <button
              onClick={() => {
                setEditingProduct(null);
                setIsProductModalOpen(true);
              }}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center space-x-1"
            >
              <Plus className="w-4 h-4 mr-1" />
              <span>Add New Product</span>
            </button>
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold">
                <tr>
                  <th className="p-4">Product Info</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="p-4 flex items-center space-x-3">
                      <img src={p.images[0]} className="w-10 h-10 rounded-xl object-cover bg-slate-100" alt="" />
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white line-clamp-1">{p.name}</p>
                        <p className="text-[10px] text-indigo-500 font-semibold">{p.brand}</p>
                      </div>
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-300">{p.category}</td>
                    <td className="p-4 font-bold text-slate-900 dark:text-white">${p.price.toFixed(2)}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.stock > 5 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        {p.stock} in stock
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Orders Management */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Order Status & Dispatch Controls</h2>
          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="font-bold text-xs text-indigo-600">#{o.id}</span>
                    <p className="text-[11px] text-slate-400">{o.userName} ({o.userEmail})</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">${o.totalAmount.toFixed(2)}</span>
                    <select
                      value={o.orderStatus}
                      onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                      className="bg-slate-100 dark:bg-slate-800 text-xs font-bold px-3 py-1 rounded-xl focus:outline-none"
                    >
                      <option value="Processing">Processing</option>
                      <option value="Packed">Packed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
                <div className="text-xs text-slate-500">
                  Address: {o.shippingAddress.street}, {o.shippingAddress.city} | Method: <strong>{o.paymentMethod}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Users Management */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Registered Users Account Control</h2>
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                <tr>
                  <th className="p-4">User</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Block/Unblock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{u.name}</td>
                    <td className="p-4 text-slate-500">{u.email}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4">
                      {u.isBlocked ? (
                        <span className="text-rose-500 font-bold">Blocked</span>
                      ) : (
                        <span className="text-emerald-500 font-bold">Active</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => handleToggleUserBlock(u.id)}
                          className="px-3 py-1 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                        >
                          {u.isBlocked ? 'Unblock' : 'Block'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Coupon Management */}
      {activeTab === 'coupons' && (
        <div className="space-y-6">
          <form onSubmit={handleCreateCoupon} className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 max-w-md">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Create Promo Code</h3>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="e.g. FLASH50"
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                className="w-full bg-slate-50 dark:bg-slate-800 px-3.5 py-2 rounded-xl text-xs font-mono border"
              />
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500">Discount %:</span>
                <input
                  type="number"
                  min="5"
                  max="90"
                  value={newCouponPercent}
                  onChange={(e) => setNewCouponPercent(Number(e.target.value))}
                  className="w-20 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl text-xs border font-bold"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold"
                >
                  Create
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Add Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border p-6 w-full max-w-lg space-y-4 max-h-[90vh] overflow-y-auto text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Add New Inventory Item</h3>
            <form onSubmit={handleSaveProduct} className="space-y-3">
              <div>
                <label className="block font-semibold mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Price ($)</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                    className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Stock Units</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: Number(e.target.value) })}
                    className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Image URL</label>
                <input
                  type="text"
                  required
                  value={productForm.images[0]}
                  onChange={(e) => setProductForm({ ...productForm, images: [e.target.value] })}
                  className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Description</label>
                <textarea
                  rows={3}
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
