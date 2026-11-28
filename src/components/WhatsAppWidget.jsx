import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function WhatsAppWidget() {
  const [showToast, setShowToast] = useState(true);
  const { storeConfig } = useStore();

  const whatsappUrl = "https://wa.me/917895768118?text=Hi%20Dizozet%2C%20I%20want%20to%20order%20reels%20bundles";

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5">
      
      {/* "Need Instant Help?" Toast Bubble (Matches Screenshot) */}
      {showToast && (
        <div className="bg-white rounded-2xl p-3 sm:p-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.12)] border border-slate-200/90 max-w-[260px] sm:max-w-[280px] animate-fadeIn transition-all flex items-start gap-2.5 relative">
          <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-emerald-500/30">
            <MessageCircle className="w-4 h-4 fill-white" />
          </div>
          
          <div className="flex-1 min-w-0 pr-4">
            <h5 className="font-extrabold text-[12px] sm:text-[13px] text-slate-900 leading-tight">
              Need Instant Help?
            </h5>
            <p className="text-[10px] sm:text-[11px] text-slate-500 leading-tight mt-0.5">
              Chat directly with our support team on WhatsApp.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 text-[11px] font-black text-emerald-600 hover:text-emerald-700 block"
            >
              Start Chat &rarr;
            </a>
          </div>

          {/* Close 'x' button */}
          <button
            onClick={() => setShowToast(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 p-0.5"
            aria-label="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Circular Green WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-[0_10px_25px_rgba(16,185,129,0.45)] hover:scale-105 active:scale-95 transition-all group relative"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-white" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 border-2 border-white rounded-full" />
      </a>

    </div>
  );
}
