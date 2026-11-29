import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SearchModal from './components/SearchModal';
import WhatsAppWidget from './components/WhatsAppWidget';
import RecentSalesToast from './components/RecentSalesToast';
import Gta6PromoModal from './components/Gta6PromoModal';
import MobileBottomNav from './components/MobileBottomNav';

import HomePage from './pages/HomePage';
import SubscriptionsPage from './pages/SubscriptionsPage';
import ReelsBundlesPage from './pages/ReelsBundlesPage';
import DigitalProductsPage from './pages/DigitalProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import MyOrdersPage from './pages/MyOrdersPage';
import AdminDashboard from './pages/AdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Simple Legal / Policy Page component
function PolicyPage({ title, content }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900">{title}</h1>
        <div className="prose text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
          {content}
        </div>
      </div>
    </div>
  );
}

function AppContent() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname === '/dizozet-totalearning-password' || pathname.startsWith('/dizozet-totalearning-password');

  // If in Admin Portal, render clean dedicated full-screen page WITHOUT storefront header/footer/widgets
  if (isAdminRoute) {
    return (
      <main className="min-h-screen">
        <Routes>
          <Route path="/dizozet-totalearning-password/*" element={<AdminDashboard />} />
          <Route path="/dizozet-totalearning-password" element={<AdminDashboard />} />
        </Routes>
      </main>
    );
  }

  // Customer Storefront Layout
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      <Navbar />
      
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Deactivate old /admin route - redirect anyone trying /admin to homepage */}
          <Route path="/admin" element={<Navigate to="/" replace />} />
          <Route path="/admin/*" element={<Navigate to="/" replace />} />
          <Route path="/shop" element={<ReelsBundlesPage />} />
          <Route path="/reels" element={<Navigate to="/shop" replace />} />
          <Route path="/reels-feed" element={<Navigate to="/shop" replace />} />
          <Route path="/reels-bundles" element={<Navigate to="/shop" replace />} />
          <Route path="/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/digital-products" element={<DigitalProductsPage />} />
          <Route path="/product/:type/:id" element={<ProductDetailPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
          <Route path="/orders" element={<MyOrdersPage />} />
          <Route path="/my-order" element={<MyOrdersPage />} />
          <Route path="/my-orders" element={<MyOrdersPage />} />

          {/* Policy & Info Routes */}
          <Route 
            path="/privacy-policy" 
            element={
              <PolicyPage 
                title="Privacy Policy" 
                content={
                  <>
                    <p>At NovaReels Store, we respect your privacy. We collect minimal information required to deliver your digital purchases, including your name, email address, and WhatsApp contact number.</p>
                    <p>Your payment information is securely processed through RBI-approved payment gateways (UPI, Razorpay, Cashfree) with 256-bit encryption. We never store credit/debit card numbers or UPI PINs.</p>
                    <p>Your download links are delivered directly to your email and WhatsApp for permanent access.</p>
                  </>
                } 
              />
            } 
          />
          <Route 
            path="/terms-and-conditions" 
            element={
              <PolicyPage 
                title="Terms & Conditions" 
                content={
                  <>
                    <p>By purchasing from NovaReels Store, you agree that you are purchasing digital goods delivered via instant Google Drive links.</p>
                    <p>All reels bundles with Personal Licenses are intended for personal page growth across Instagram Reels, YouTube Shorts, and Facebook. Commercial Reseller License purchases include full rights to resell and distribute to clients.</p>
                    <p>All video content is delivered 100% watermark-free in 1080p full HD resolution.</p>
                  </>
                } 
              />
            } 
          />
          <Route 
            path="/refund-policy" 
            element={
              <PolicyPage 
                title="Refund & Replacement Policy" 
                content={
                  <>
                    <p>Because digital files and Google Drive links are delivered instantly and permanently upon purchase, standard cash refunds are generally not offered once files are accessed.</p>
                    <p>However, we guarantee 100% customer satisfaction. If any link is expired or if you face difficulty accessing any folder, our WhatsApp creator support team (+91 78957 68118) provides instant link re-issuance and replacement within minutes.</p>
                  </>
                } 
              />
            } 
          />
          <Route 
            path="/contact-us" 
            element={
              <PolicyPage 
                title="Contact Customer Support" 
                content={
                  <>
                    <p>Need help with your download or have custom reels bundle requirements? Contact our team anytime:</p>
                    <p><strong>WhatsApp Support:</strong> +91 78957 68118 (Available 24/7)</p>
                    <p><strong>Email:</strong> support@novareels.store</p>
                    <p>Average response time: Under 5 minutes on WhatsApp.</p>
                  </>
                } 
              />
            } 
          />
        </Routes>
      </main>

      <Footer />

      {/* Interactive Global Elements */}
      <CartDrawer />
      <SearchModal />
      <WhatsAppWidget />
      <RecentSalesToast />
      <Gta6PromoModal />
      <MobileBottomNav />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppContent />
      </BrowserRouter>
    </StoreProvider>
  );
}
