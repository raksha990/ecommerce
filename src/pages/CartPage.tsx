import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  ShoppingBag,
  Trash2,
  Tag,
  ArrowRight,
  ShieldCheck,
  Truck,
  Heart,
  Plus,
  Minus,
  Check,
} from 'lucide-react';

interface CartPageProps {
  onNavigate: (tab: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    appliedCoupon,
    discountAmount,
    applyCoupon,
    removeCoupon,
    toggleWishlist,
    cartSubtotal,
    cartTotalCount,
  } = useShop();

  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [applying, setApplying] = useState(false);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;
    setApplying(true);
    await applyCoupon(couponCodeInput.trim());
    setApplying(false);
  };

  const gstAmount = Math.max(0, (cartSubtotal - discountAmount) * 0.18);
  const shippingCharge = cartSubtotal > 150 || cartSubtotal === 0 ? 0 : 15.0;
  const totalAmount = Math.max(0, cartSubtotal - discountAmount) + gstAmount + shippingCharge;

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 max-w-xl mx-auto my-12">
        <div className="w-16 h-16 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Your Shopping Cart is Empty</h2>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Looks like you haven't added anything to your cart yet. Explore our curated collections to find what you love!
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg shadow-indigo-500/20 transition-all"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Shopping Cart</h1>
          <p className="text-xs text-slate-500">You have {cartTotalCount} item(s) in your cart</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-rose-500 hover:underline font-semibold"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Item List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, idx) => (
            <div
              key={`${item.product.id}_${item.selectedSize}_${item.selectedColor}_${idx}`}
              className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-4 w-full sm:w-auto">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-2xl object-cover bg-slate-100 dark:bg-slate-800 shrink-0"
                />
                <div>
                  <h3
                    onClick={() => onNavigate('shop')}
                    className="text-sm font-bold text-slate-900 dark:text-white hover:text-indigo-600 cursor-pointer line-clamp-1"
                  >
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{item.product.brand}</p>
                  {(item.selectedSize || item.selectedColor) && (
                    <div className="flex items-center space-x-2 text-[11px] text-slate-500 mt-1">
                      {item.selectedSize && <span>Size: <strong>{item.selectedSize}</strong></span>}
                      {item.selectedColor && <span>Color: <strong>{item.selectedColor}</strong></span>}
                    </div>
                  )}
                  <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-2 sm:hidden">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Quantity Controls & Remove */}
              <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto space-x-6">
                <div className="flex items-center border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <button
                    onClick={() =>
                      updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)
                    }
                    className="p-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 font-bold"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold text-slate-900 dark:text-white">{item.quantity}</span>
                  <button
                    onClick={() =>
                      updateCartQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)
                    }
                    className="p-2 text-slate-600 dark:text-slate-300 hover:text-indigo-600 font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="hidden sm:block text-right">
                  <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleWishlist(item.product)}
                    className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                    title="Save to Wishlist"
                  >
                    <Heart className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                    className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                    title="Remove Item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary & Coupon Column */}
        <div className="space-y-6">
          {/* Coupon Promo Input Box */}
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center">
              <Tag className="w-4 h-4 mr-2 text-indigo-600" /> Apply Coupon Code
            </h3>

            {appliedCoupon ? (
              <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Code: {appliedCoupon.code} ({appliedCoupon.discountPercent}% OFF)
                  </p>
                  <p className="text-[10px] text-emerald-600">Saved ${discountAmount.toFixed(2)} on order</p>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs text-rose-500 hover:underline font-semibold"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="e.g. WELCOME20"
                  value={couponCodeInput}
                  onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                  className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 px-3.5 py-2.5 rounded-xl text-xs font-mono border border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
                <button
                  type="submit"
                  disabled={applying || !couponCodeInput.trim()}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-500/20 transition-all disabled:opacity-50"
                >
                  {applying ? 'Checking...' : 'Apply'}
                </button>
              </form>
            )}

            <div className="text-[11px] text-slate-400">
              Try <strong className="text-indigo-600 dark:text-indigo-400">WELCOME20</strong> for 20% off or <strong className="text-indigo-600 dark:text-indigo-400">SUMMER15</strong>
            </div>
          </div>

          {/* Price Calculations */}
          <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-4 shadow-xl border border-slate-800">
            <h3 className="text-sm font-bold border-b border-slate-800 pb-3">Order Financial Summary</h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Cart Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Coupon Savings</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-300">
                <span>GST Tax (18%)</span>
                <span>${gstAmount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-slate-300">
                <span>Estimated Shipping</span>
                <span>{shippingCharge === 0 ? <strong className="text-emerald-400">FREE</strong> : `$${shippingCharge.toFixed(2)}`}</span>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-between font-extrabold text-base text-white">
                <span>Total Due</span>
                <span className="text-indigo-400">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('checkout')}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl shadow-indigo-500/25 flex items-center justify-center space-x-2 transition-transform hover:scale-[1.02] active:scale-95"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center space-x-2 text-[10px] text-slate-400 pt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>256-Bit SSL Encrypted Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
