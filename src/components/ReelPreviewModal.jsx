import React, { useState } from 'react';
import { 
  X, 
  Volume2, 
  VolumeX, 
  Play, 
  Zap, 
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function ReelPreviewModal({ previewItem, onClose }) {
  const [isMuted, setIsMuted] = useState(false);
  const { addToCart, storeConfig } = useStore();
  const navigate = useNavigate();

  if (!previewItem) return null;

  const handleBuyNow = () => {
    addToCart({
      id: `reel-${previewItem.id || 'preview'}`,
      productId: previewItem.id || 'preview',
      type: 'reels-bundle',
      title: previewItem.title,
      price: previewItem.price || 99,
      thumbnail: previewItem.thumbnail || previewItem.image,
      googleDriveLink: previewItem.googleDriveLink
    }, false);
    onClose();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-sm sm:max-w-md bg-slate-900 border border-orange-500/40 rounded-[28px] overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-3.5 px-4 bg-slate-950/90 border-b border-white/10 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
            <span className="text-xs font-black tracking-wide uppercase text-[#a1e3d8]">
              Live Reel Preview • 1080P HD
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 9:16 Smartphone Video Display */}
        <div className="relative aspect-[9/16] max-h-[460px] sm:max-h-[500px] bg-black flex items-center justify-center overflow-hidden group">
          {previewItem.videoUrl ? (
            <video
              src={previewItem.videoUrl}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="relative w-full h-full">
              <img
                src={previewItem.thumbnail || previewItem.image}
                alt={previewItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent flex flex-col justify-end p-4 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-[#a1e3d8] text-[10px] font-black uppercase tracking-wider text-teal-950">
                    {previewItem.category || 'Viral AI Reel'}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] font-bold text-slate-300">
                    No Watermark
                  </span>
                </div>
                <h4 className="font-extrabold text-sm sm:text-base leading-snug line-clamp-2">
                  {previewItem.title}
                </h4>
              </div>
            </div>
          )}

          {/* Video Overlay Badges */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10 pointer-events-none">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-black/70 backdrop-blur-md text-white border border-white/20">
              9:16 Vertical
            </span>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-xs">
              Instant Access
            </span>
          </div>

          {/* Sound Toggle */}
          {previewItem.videoUrl && (
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md transition-all z-10"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Footer Offer & CTA */}
        <div className="p-4 bg-slate-950 border-t border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-400 font-medium block">
                Instant Google Drive Download
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black text-white">
                  {storeConfig.currencySymbol}{previewItem.price || 99}.00
                </span>
                <span className="text-xs text-slate-500 line-through">
                  {storeConfig.currencySymbol}999.00
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-orange-500/20 text-orange-400 border border-orange-500/40">
              90% OFF
            </span>
          </div>

          <button
            onClick={handleBuyNow}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 active:scale-98 transition-all"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Buy Bundle Now — {storeConfig.currencySymbol}{previewItem.price || 99}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
