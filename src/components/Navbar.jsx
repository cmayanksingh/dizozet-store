import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  Search, 
  Menu, 
  X, 
  ArrowRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { cartCount, setIsCartOpen, setIsSearchOpen, storeConfig } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e, path) => {
    if (path.includes('#')) {
      e.preventDefault();
      const [route, hash] = path.split('#');
      if (location.pathname !== '/' && route === '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileMenuOpen(false);
    } else {
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Reels Feed', path: '/reels-bundles' },
    { name: 'Blog', path: '/#creator-proof' },
    { name: 'Resell & Earn', path: '/#dizozet-plans' },
    { name: 'My Orders', path: '/my-orders' },
    { name: 'About Us', path: '/#why-us' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_2px_10px_rgba(20,10,50,0.03)]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[66px] sm:h-[74px] gap-2 sm:gap-4">
          
          {/* Logo & Store Name */}
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-black border border-slate-800 flex items-center justify-center shrink-0 shadow-sm shadow-orange-500/20 group-hover:scale-105 transition-transform overflow-hidden">
              <span className="text-white font-black text-xs tracking-tighter">
                <span className="text-[#a1e3d8]">D</span><span className="text-orange-500">z</span>
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-black text-[15px] sm:text-[17px] text-slate-950 tracking-tight leading-tight whitespace-nowrap">
                Dizozet
              </span>
              <span className="hidden sm:inline text-[9px] sm:text-[11px] font-medium text-slate-500 tracking-tight whitespace-nowrap">
                Premium Digital Products &amp; Reels Vault
              </span>
            </div>
          </Link>

          {/* Desktop Navigation with active Underline */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path || (link.path === '/' && location.pathname === '/');
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className={`text-[15px] font-bold transition-all relative py-1 ${
                    isActive
                      ? 'text-slate-950'
                      : 'text-slate-600 hover:text-orange-600'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-[-4px] left-0 right-0 h-[2.5px] bg-gradient-to-r from-orange-500 to-amber-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Bar (Search & Cart) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Search Input Pill */}
            <div 
              onClick={() => setIsSearchOpen(true)}
              className="relative hidden sm:flex items-center bg-slate-50 hover:bg-orange-50/40 focus-within:bg-white border border-slate-200 rounded-full pl-3.5 pr-3 py-1 cursor-pointer transition-all w-48 lg:w-56"
            >
              <Search className="w-4 h-4 text-orange-500 shrink-0 mr-2" />
              <input
                type="text"
                readOnly
                placeholder="Search bundles..."
                className="w-full bg-transparent text-[13px] font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none cursor-pointer"
              />
            </div>

            {/* Mobile Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="sm:hidden w-9 h-9 rounded-xl bg-orange-50 text-orange-600 border border-orange-200/60 flex items-center justify-center active:scale-95 transition-transform"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Cart Button with Circular Badge */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="px-3.5 sm:px-4 h-9 sm:h-10 rounded-full bg-slate-50 hover:bg-orange-50 border border-slate-200 hover:border-orange-200 flex items-center gap-2 transition-all relative shrink-0 group active:scale-95"
              aria-label="Cart"
            >
              <div className="relative">
                <ShoppingCart className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-orange-600 group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-orange-600 text-white text-[10px] font-black flex items-center justify-center shadow-xs">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-800">Cart</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-xl border border-slate-200 text-slate-900 flex items-center justify-center hover:bg-slate-100 active:scale-95"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2 shadow-xl animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={(e) => handleNavClick(e, link.path)}
              className="flex items-center justify-between p-2.5 rounded-xl font-bold text-sm text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
            >
              <span>{link.name}</span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100">
            <a
              href="https://wa.me/917895768118?text=Hi%20Dizozet%2C%20I%20want%20to%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 bg-[#a1e3d8] hover:bg-[#7be0d2] text-teal-950 rounded-xl font-extrabold text-xs flex items-center justify-center gap-2 shadow-xs"
            >
              <span>WhatsApp Instant Support (7895768118)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
