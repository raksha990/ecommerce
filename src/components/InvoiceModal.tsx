import React from 'react';
import { Order } from '../types';
import { X, Printer, Download, ShoppingBag, CheckCircle2 } from 'lucide-react';

interface InvoiceModalProps {
  order: Order | null;
  onClose: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ order, onClose }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header Action Bar */}
        <div className="p-4 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Printer className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Tax Invoice & Order Receipt</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center space-x-1 shadow-sm"
            >
              <Printer className="w-3.5 h-3.5 mr-1" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:text-slate-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Body */}
        <div className="p-8 overflow-y-auto space-y-6 text-slate-800 dark:text-slate-200 text-xs printable-invoice">
          {/* Company Branding & Invoice Metadata */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b border-slate-200 dark:border-slate-800 pb-6 gap-4">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <span className="text-xl font-extrabold text-slate-900 dark:text-white">AuraShop Inc.</span>
              </div>
              <p className="text-[11px] text-slate-500">Official GST Invoice</p>
              <p className="text-[11px] text-slate-500">GSTIN: 07AAAAA0000A1Z5</p>
            </div>

            <div className="text-left sm:text-right">
              <span className="inline-block px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold uppercase tracking-wider text-[10px] mb-2">
                Payment Status: {order.paymentStatus}
              </span>
              <p className="font-bold text-sm text-slate-900 dark:text-white">INVOICE #{order.id}</p>
              <p className="text-[11px] text-slate-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Customer & Shipping Addresses */}
          <div className="grid grid-cols-2 gap-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800/80">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px] text-indigo-600 dark:text-indigo-400 mb-1">
                Billed To
              </h4>
              <p className="font-semibold text-slate-900 dark:text-white">{order.userName}</p>
              <p className="text-slate-500">{order.userEmail}</p>
              <p className="text-slate-500">{order.shippingAddress.phone}</p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px] text-indigo-600 dark:text-indigo-400 mb-1">
                Shipping Address
              </h4>
              <p className="text-slate-700 dark:text-slate-300">{order.shippingAddress.street}</p>
              <p className="text-slate-700 dark:text-slate-300">
                {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}
              </p>
              <p className="text-slate-700 dark:text-slate-300">{order.shippingAddress.country}</p>
            </div>
          </div>

          {/* Itemized Table */}
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-2">Order Summary</h4>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    <th className="p-3">Item Description</th>
                    <th className="p-3 text-center">Qty</th>
                    <th className="p-3 text-right">Unit Price</th>
                    <th className="p-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-[11px]">
                  {order.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-medium">
                        <p className="text-slate-900 dark:text-white">{item.name}</p>
                        {(item.size || item.color) && (
                          <span className="text-[10px] text-slate-400">
                            {item.size ? `Size: ${item.size} ` : ''} {item.color ? `Color: ${item.color}` : ''}
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center font-semibold">{item.quantity}</td>
                      <td className="p-3 text-right text-slate-600 dark:text-slate-400">${item.price.toFixed(2)}</td>
                      <td className="p-3 text-right font-bold text-slate-900 dark:text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Financial Breakdown */}
          <div className="flex justify-end">
            <div className="w-full max-w-xs space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span>${order.subtotal.toFixed(2)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>Coupon Discount ({order.couponCode})</span>
                  <span>-${order.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>GST (18% Included)</span>
                <span>${order.gstAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Shipping Charges</span>
                <span>{order.shippingCharge === 0 ? 'FREE' : `$${order.shippingCharge.toFixed(2)}`}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between font-extrabold text-sm text-slate-900 dark:text-white">
                <span>Total Amount</span>
                <span className="text-indigo-600 dark:text-indigo-400">${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 text-center">
            <p>Payment Method: <strong>{order.paymentMethod}</strong> | Order Tracking Number: <strong>{order.trackingNumber}</strong></p>
            <p className="mt-1">Thank you for shopping with AuraShop! For support, contact support@aurashop.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};
