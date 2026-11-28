import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Film, ShoppingCart, MessageCircle, Play } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function MobileBottomNav() {
  const { pathname } = useLocation();
  const { cartCount, setIsCartOpen, storeConfig } = useStore();

  return (
    <nav className="md:hidden fixed left-3 right-3 bottom-3 z-40 min-h-[56px] bg-slate-950/92 backdrop-blur-2xl border border-orange-500/30 rounded-2xl flex items-center justify-around px-2 shadow-2xl text-white">
      
      {/* Home */}
      <Link
        to="/"
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-colors ${
          pathname === '/' ? 'text-orange-500 font-bold' : 'text-slate-400 hover:text-white'
        }`}
      >
        <Home className="w-4 h-4 mb-0.5" />
        <span className="text-[10px]">Home</span>
      </Link>

      {/* Shop All */}
      <Link
        to="/shop"
        className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-colors ${
          pathname === '/shop' ? 'text-orange-500 font-bold' : 'text-slate-400 hover:text-white'
        }`}
      >
        <Film className="w-4 h-4 mb-0.5" />
        <span className="text-[10px]">Shop</span>
      </Link>

      {/* Demo Previews */}
      <a
        href="/#rbui-preview"
        className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-colors text-slate-400 hover:text-white"
      >
        <Play className="w-4 h-4 mb-0.5" />
        <span className="text-[10px]">Previews</span>
      </a>

      {/* Cart */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-colors text-slate-400 hover:text-white relative"
      >
        <div className="relative">
          <ShoppingCart className="w-4 h-4 mb-0.5 text-[#a1e3d8]" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 w-3.5 h-3.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[9px] font-black flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px]">Cart</span>
      </button>

      {/* WhatsApp */}
      <a
        href="https://wa.me/917895768118?text=Hi%20Dizozet%2C%20I%20want%20to%20order"
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-emerald-400 hover:text-emerald-300"
      >
        <MessageCircle className="w-4 h-4 mb-0.5" />
        <span className="text-[10px]">Chat</span>
      </a>

    </nav>
  );
}
