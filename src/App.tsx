import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { QuickViewModal } from './components/QuickViewModal';
import { AuthModal } from './components/AuthModal';
import { AiAssistant } from './components/AiAssistant';

// Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

import { Order } from './types';

export function AppContent() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const handleOrderSuccess = (order: Order) => {
    setCompletedOrder(order);
    setActiveTab('order-success');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white transition-colors duration-300">
      {/* Navigation Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {activeTab === 'home' && <HomePage onNavigate={setActiveTab} />}
        {activeTab === 'shop' && <ShopPage />}
        {activeTab === 'cart' && <CartPage onNavigate={setActiveTab} />}
        {activeTab === 'wishlist' && <WishlistPage onNavigate={setActiveTab} />}
        {activeTab === 'checkout' && (
          <CheckoutPage onOrderSuccess={handleOrderSuccess} onNavigate={setActiveTab} />
        )}
        {activeTab === 'order-success' && (
          <OrderSuccessPage order={completedOrder} onNavigate={setActiveTab} />
        )}
        {(activeTab === 'orders' || activeTab === 'profile') && (
          <UserDashboardPage onNavigate={setActiveTab} />
        )}
        {activeTab === 'admin' && <AdminDashboardPage />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Modals & Overlays */}
      <QuickViewModal />
      <AuthModal />
      <AiAssistant />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ShopProvider>
        <AppContent />
      </ShopProvider>
    </AuthProvider>
  );
}
