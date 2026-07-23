import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';
import { Order, PaymentMethod, Address } from '../types';
import {
  CreditCard,
  Truck,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Banknote,
  Lock,
  ArrowRight,
  User as UserIcon,
  Phone,
  MapPin,
  X,
} from 'lucide-react';

interface CheckoutPageProps {
  onOrderSuccess: (order: Order) => void;
  onNavigate: (tab: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onOrderSuccess, onNavigate }) => {
  const { user, openAuthModal } = useAuth();
  const { cart, cartSubtotal, appliedCoupon, discountAmount, clearCart, showToast } = useShop();

  const defaultAddr: Address = user?.addresses && user.addresses.length > 0
    ? user.addresses[0]
    : {
        id: 'addr_temp',
        fullName: user?.name || '',
        phone: user?.phone || '',
        street: '123 Market Street, Suite 400',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94103',
        country: 'USA',
      };

  const [shippingAddress, setShippingAddress] = useState<Address>(defaultAddr);
  const [useSameBilling, setUseSameBilling] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Razorpay');
  const [placingOrder, setPlacingOrder] = useState(false);
  const [isRazorpayModalOpen, setIsRazorpayModalOpen] = useState(false);

  const gstAmount = Math.max(0, (cartSubtotal - discountAmount) * 0.18);
  const shippingCharge = cartSubtotal > 150 || cartSubtotal === 0 ? 0 : 15.0;
  const totalAmount = Math.max(0, cartSubtotal - discountAmount) + gstAmount + shippingCharge;

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 my-12 space-y-4 max-w-md mx-auto">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">No Items to Checkout</h2>
        <button
          onClick={() => onNavigate('shop')}
          className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const handleCreateOrder = async () => {
    if (!user) {
      openAuthModal('login');
      showToast('Please sign in to complete your checkout', 'info');
      return;
    }

    if (!shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.street || !shippingAddress.city) {
      showToast('Please fill in all required shipping address fields', 'error');
      return;
    }

    if (paymentMethod === 'Razorpay' && !isRazorpayModalOpen) {
      setIsRazorpayModalOpen(true);
      return;
    }

    setPlacingOrder(true);
    try {
      const orderItems = cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.images[0],
        size: item.selectedSize,
        color: item.selectedColor,
      }));

      const newOrder = await api.createOrder({
        items: orderItems,
        shippingAddress,
        billingAddress: useSameBilling ? shippingAddress : shippingAddress,
        paymentMethod,
        couponCode: appliedCoupon?.code,
        discount: discountAmount,
      });

      clearCart();
      setIsRazorpayModalOpen(false);
      showToast('Order placed successfully!', 'success');
      onOrderSuccess(newOrder);
    } catch (err: any) {
      showToast(err.message || 'Failed to place order', 'error');
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Checkout</h1>
        <p className="text-xs text-slate-500">Provide shipping address and select payment method</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Forms Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Sign in Prompt Banner if Guest */}
          {!user && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-amber-900 dark:text-amber-200">Already have an account?</p>
                <p className="text-[11px] text-amber-700 dark:text-amber-400">Sign in for faster checkout and saved addresses.</p>
              </div>
              <button
                onClick={() => openAuthModal('login')}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-sm"
              >
                Sign In
              </button>
            </div>
          )}

          {/* Shipping Address Form */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-indigo-600" /> Shipping Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.fullName}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Phone Number *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.phone}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.street}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">City *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.city}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">State / Province *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.state}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">ZIP / Postal Code *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.zipCode}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Country *</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.country}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center">
              <CreditCard className="w-4 h-4 mr-2 text-indigo-600" /> Select Payment Method
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Razorpay Option */}
              <div
                onClick={() => setPaymentMethod('Razorpay')}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                  paymentMethod === 'Razorpay'
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Razorpay</span>
                  <ShieldCheck className="w-4 h-4 text-indigo-500" />
                </div>
                <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Cards, Netbanking & Wallets</p>
              </div>

              {/* UPI Option */}
              <div
                onClick={() => setPaymentMethod('UPI')}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                  paymentMethod === 'UPI'
                    ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">UPI Instant</span>
                  <QrCode className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Google Pay, PhonePe, Paytm</p>
              </div>

              {/* COD Option */}
              <div
                onClick={() => setPaymentMethod('COD')}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                  paymentMethod === 'COD'
                    ? 'border-amber-600 bg-amber-50/50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400">Cash On Delivery</span>
                  <Banknote className="w-4 h-4 text-amber-500" />
                </div>
                <p className="text-[11px] font-medium text-slate-600 dark:text-slate-400">Pay cash upon doorstep delivery</p>
              </div>
            </div>

            {/* UPI QR Display if UPI selected */}
            {paymentMethod === 'UPI' && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4">
                <div className="w-24 h-24 bg-white p-2 rounded-xl shadow-md border shrink-0">
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=aurashop@upi"
                    alt="UPI QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                  <p className="font-bold text-slate-900 dark:text-white">Scan & Pay via any UPI App</p>
                  <p>VPA: <strong className="text-indigo-600 dark:text-indigo-400 font-mono">aurashop@upi</strong></p>
                  <p className="text-[11px] text-slate-400">Order will be processed automatically upon payment verification.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-4 shadow-xl border border-slate-800">
            <h3 className="text-sm font-bold border-b border-slate-800 pb-3">Final Order Review</h3>

            {/* Cart Items List */}
            <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-slate-800/60">
                  <div className="flex items-center space-x-2 truncate pr-2">
                    <img src={item.product.images[0]} className="w-8 h-8 rounded-lg object-cover" alt="" />
                    <span className="truncate">{item.product.name} (x{item.quantity})</span>
                  </div>
                  <span className="font-bold shrink-0">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs pt-2 border-t border-slate-800">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>GST Tax (18%)</span>
                <span>${gstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping Charges</span>
                <span>{shippingCharge === 0 ? 'FREE' : `$${shippingCharge.toFixed(2)}`}</span>
              </div>
              <div className="pt-3 border-t border-slate-800 flex justify-between font-extrabold text-base text-white">
                <span>Total Amount</span>
                <span className="text-indigo-400">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCreateOrder}
              disabled={placingOrder}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl shadow-indigo-500/25 flex items-center justify-center space-x-2 transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-50"
            >
              <span>{placingOrder ? 'Processing Order...' : `Pay $${totalAmount.toFixed(2)} & Place Order`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Simulated Razorpay Modal */}
      {isRazorpayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-2xl p-6 space-y-5">
            <button
              onClick={() => setIsRazorpayModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-xs">
                RZP
              </div>
              <div>
                <h3 className="text-sm font-bold">Razorpay Gateway Simulator</h3>
                <p className="text-[10px] text-slate-400">AuraShop Merchant ID: rzp_test_9021</p>
              </div>
            </div>

            <div className="bg-slate-800/80 p-3 rounded-2xl border border-slate-700/80 space-y-1 text-xs">
              <p className="text-slate-400">Total Payable Amount:</p>
              <p className="text-xl font-extrabold text-emerald-400">${totalAmount.toFixed(2)}</p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-300">Simulate Payment Event:</p>

              <button
                onClick={handleCreateOrder}
                disabled={placingOrder}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-500/20 flex items-center justify-center space-x-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simulate Successful Payment</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
