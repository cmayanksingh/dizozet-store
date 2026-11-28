import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  MessageCircle, 
  Lock, 
  Film,
  Zap,
  ArrowRight 
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { storeConfig } = useStore();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-10 pb-20 sm:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 pb-8 sm:pb-12 border-b border-slate-800 text-slate-300">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center shrink-0 border border-orange-500/20">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">Instant Delivery</h4>
              <p className="text-[10px] sm:text-xs text-slate-400">Direct Google Drive access</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#a1e3d8]/15 text-[#a1e3d8] flex items-center justify-center shrink-0 border border-[#a1e3d8]/30">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">100% Watermark-Free</h4>
              <p className="text-[10px] sm:text-xs text-slate-400">Commercial rights ready</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">WhatsApp Support</h4>
              <p className="text-[10px] sm:text-xs text-slate-400">+91 78957 68118</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center shrink-0 border border-orange-500/20">
              <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white">Encrypted Pay</h4>
              <p className="text-[10px] sm:text-xs text-slate-400">UPI, QR & Cards</p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 py-8 sm:py-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-xl bg-black border border-slate-800 flex items-center justify-center text-white shadow-md">
                <span className="font-black text-xs">
                  <span className="text-[#a1e3d8]">D</span><span className="text-orange-500">z</span>
                </span>
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                Dizozet
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              India's #1 dedicated reel bundle store offering 192,000+ curated, ready-to-post vertical video reels across 135+ bundles with instant Google Drive access.
            </p>
            <div className="pt-1">
              <a 
                href="https://wa.me/917895768118?text=Hi%20Dizozet%2C%20I%20have%20a%20question"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#a1e3d8] hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp: +91 78957 68118</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Quick Navigation</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop All 135+ Bundles</Link></li>
              <li><a href="/#trending-packs" className="hover:text-white transition-colors">Trending Packs</a></li>
              <li><a href="/#rbui-preview" className="hover:text-white transition-colors">Live Demo Samples</a></li>
              <li><a href="/#dizozet-plans" className="hover:text-white transition-colors">All-in-One Pass</a></li>
              <li><Link to="/my-orders" className="hover:text-white transition-colors">Track My Order</Link></li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Popular Niches</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><Link to="/shop" className="hover:text-white transition-colors">AI & Mad Scientist Reels</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Billionaire & Luxury</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">GTA 6 & Gaming 4K</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Viral Comedy & Dialogue</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Cute Baby & Kids</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Health & Medical Facts</Link></li>
            </ul>
          </div>

          {/* Legal / Policies */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Legal & Policies</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/refund-policy" className="hover:text-white transition-colors">Refund & Delivery Policy</Link></li>
              <li><Link to="/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><a href="https://wa.me/917895768118" className="hover:text-white transition-colors">Resell & Earn Partner</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} Dizozet. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            <span>Instant Google Drive Delivery</span>
            <span>•</span>
            <span>256-Bit SSL Encrypted</span>
            <span>•</span>
            <span>Made for Creators in India</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
