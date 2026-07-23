import React, { useEffect, useState } from 'react';
import { Order } from '../types';
import confetti from 'canvas-confetti';
import { CheckCircle2, PackageCheck, Printer, ArrowRight, ShoppingBag } from 'lucide-react';
import { InvoiceModal } from '../components/InvoiceModal';

interface OrderSuccessPageProps {
  order: Order | null;
  onNavigate: (tab: string) => void;
}

export const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({ order, onNavigate }) => {
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);

  useEffect(() => {
    // Launch celebratory confetti burst
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, []);

  if (!order) {
    return (
      <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 my-12 space-y-4 max-w-md mx-auto">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">No Order Found</h2>
        <button
          onClick={() => onNavigate('home')}
          className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold"
        >
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 space-y-8">
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-2xl text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-500 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
            Order Confirmed & Paid
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Thank You For Your Order!
          </h1>
          <p className="text-xs text-slate-500">
            Order Number: <strong className="text-indigo-600 dark:text-indigo-400">{order.id}</strong>
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800/80 text-left space-y-2 text-xs">
          <div className="flex justify-between text-slate-600 dark:text-slate-300">
            <span>Estimated Delivery:</span>
            <strong className="text-slate-900 dark:text-white">{order.estimatedDelivery}</strong>
          </div>
          <div className="flex justify-between text-slate-600 dark:text-slate-300">
            <span>Tracking Number:</span>
            <strong className="text-indigo-600 dark:text-indigo-400 font-mono">{order.trackingNumber}</strong>
          </div>
          <div className="flex justify-between text-slate-600 dark:text-slate-300">
            <span>Total Paid Amount:</span>
            <strong className="text-emerald-600 dark:text-emerald-400">${order.totalAmount.toFixed(2)}</strong>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => setIsInvoiceOpen(true)}
            className="flex-1 py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold flex items-center justify-center space-x-2 transition-colors"
          >
            <Printer className="w-4 h-4 text-indigo-500" />
            <span>Download Invoice PDF</span>
          </button>

          <button
            onClick={() => onNavigate('orders')}
            className="flex-1 py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg shadow-indigo-500/20 flex items-center justify-center space-x-2 transition-transform hover:scale-105"
          >
            <PackageCheck className="w-4 h-4" />
            <span>Track Order Status</span>
          </button>
        </div>
      </div>

      <InvoiceModal
        order={isInvoiceOpen ? order : null}
        onClose={() => setIsInvoiceOpen(false)}
      />
    </div>
  );
};
