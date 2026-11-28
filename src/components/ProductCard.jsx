import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  Film, 
  ArrowRight,
  Check,
  Star
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product, type = 'reels-bundle' }) {
  const { addToCart, storeConfig } = useStore();
  const navigate = useNavigate();

  const reelCount = product.reelCount || (product.title?.match(/(\d+)\+?/)?.[1]) || '1500';
  const price = product.personalPrice || product.price || 99;
  const originalPrice = product.personalOriginalPrice || product.originalPrice || 999;
  const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100) || 90;

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: `reel-${product.id}`,
      productId: product.id,
      type: 'reels-bundle',
      title: product.title,
      price: price,
      thumbnail: product.thumbnail || product.image,
      googleDriveLink: product.googleDriveLink
    }, false);
    navigate('/checkout');
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: `reel-${product.id}`,
      productId: product.id,
      type: 'reels-bundle',
      title: product.title,
      price: price,
      thumbnail: product.thumbnail || product.image,
      googleDriveLink: product.googleDriveLink
    }, true);
  };

  const isHot = product.isHot || product.rating >= 4.9 || product.title?.includes('GTA') || product.title?.includes('Sheru') || product.title?.includes('Mad Scientist');

  return (
    <div className="bg-white rounded-[22px] sm:rounded-[24px] border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-orange-400 hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
      
      {/* Thumbnail Area */}
      <Link to={`/product/reels-bundle/${product.id}`} className="relative aspect-[4/3] overflow-hidden bg-slate-900 block">
        <img
          src={product.thumbnail || product.image}
          alt={product.title}
          width="384"
          height="288"
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80';
          }}
        />

        {/* Diagonal Corner Ribbon: HOT */}
        {isHot && (
          <div className="absolute top-0 right-0 overflow-hidden w-24 h-24 pointer-events-none">
            <div className="absolute transform rotate-45 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 text-white font-black text-[9px] py-1 right-[-32px] top-[18px] w-[120px] text-center shadow-md flex items-center justify-center gap-1">
              <span>👑</span>
              <span>HOT</span>
            </div>
          </div>
        )}

        {/* Resolution Badge */}
        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-black bg-black/85 text-white border border-white/20">
          1080P
        </span>

        {/* Niche Tag Bottom Left: #a1e3d8 mint */}
        {product.category && (
          <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-[#a1e3d8] text-teal-950 border border-white/60 shadow-xs truncate max-w-[120px]">
            {product.category}
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
        
        <div className="space-y-2">
          <Link to={`/product/reels-bundle/${product.id}`}>
            <h3 className="font-extrabold text-[13px] sm:text-[14px] text-slate-900 hover:text-orange-600 transition-colors line-clamp-2 leading-snug">
              {product.title}
            </h3>
          </Link>

          <div className="flex items-center gap-2 pt-0.5">
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-black bg-[#a1e3d8]/40 text-teal-950 border border-[#a1e3d8]">
              {reelCount}+ Reels
            </span>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 text-slate-700 flex items-center gap-1">
              <Film className="w-3 h-3 text-slate-500" />
              <span>MP4</span>
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-2.5">
          {/* Price & Discount */}
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xs text-slate-400 line-through font-semibold">
                {storeConfig.currencySymbol}{originalPrice}.00
              </span>
              <span className="text-xl font-black text-slate-900">
                {storeConfig.currencySymbol}{price}.00
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-orange-50 text-orange-600 border border-orange-200">
              {discountPercent}% OFF
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleAddToCart}
              className="py-2 sm:py-2.5 px-2 rounded-xl bg-slate-100 hover:bg-[#a1e3d8]/30 text-slate-800 hover:text-teal-950 border border-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors active:scale-95"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={handleBuyNow}
              className="py-2 sm:py-2.5 px-2 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs flex items-center justify-center gap-1 shadow-md shadow-orange-500/25 active:scale-95 transition-all"
            >
              <span>Buy Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
