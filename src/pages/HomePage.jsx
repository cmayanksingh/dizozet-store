import React, { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Film, 
  ShieldCheck, 
  Zap, 
  Star, 
  CheckCircle2, 
  FolderKanban, 
  Play, 
  ChevronDown,
  ChevronUp,
  MessageCircle,
  TrendingUp,
  Award,
  Video
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import ReelPreviewModal from '../components/ReelPreviewModal';
import { 
  whyChooseUsFeatures, 
  customerReviews, 
  generalFaqs,
  upcomingBundlesList 
} from '../data/storeContent';

export default function HomePage() {
  const { reelsBundles, storeConfig, addToCart, reviews } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Dizozet - Download Viral Reels Bundles for Creators in India";
  }, []);

  // Section 2: Top 6 Trending Bundles (GTA 6, Sheru Bhai, Ulti Duniya, Mad Scientist, Funny Kids, Dr Skeleton)
  const trendingBundles = useMemo(() => {
    const priorityKeywords = ['gta', 'sheru', 'mad scientist', 'ulti pulti', 'funny kids', 'dr skeleton', 'health'];
    const selected = [];
    const remaining = [...reelsBundles];

    for (const kw of priorityKeywords) {
      const idx = remaining.findIndex(b => b.title?.toLowerCase().includes(kw));
      if (idx !== -1) {
        selected.push(remaining[idx]);
        remaining.splice(idx, 1);
      }
    }

    while (selected.length < 6 && remaining.length > 0) {
      selected.push(remaining.shift());
    }
    return selected;
  }, [reelsBundles]);

  // Section 4: 8 Fresh Drops
  const freshDropBundles = useMemo(() => {
    const priorityKeywords = ['baby dancing', 'health awareness', 'influencer girls', 'snake', 'premanand', 'rust', 'stickman', 'monkey'];
    const selected = [];
    const remaining = reelsBundles.filter(b => !trendingBundles.some(t => t.id === b.id));

    for (const kw of priorityKeywords) {
      const idx = remaining.findIndex(b => b.title?.toLowerCase().includes(kw));
      if (idx !== -1) {
        selected.push(remaining[idx]);
        remaining.splice(idx, 1);
      }
    }

    while (selected.length < 8 && remaining.length > 0) {
      selected.push(remaining.shift());
    }
    return selected;
  }, [reelsBundles, trendingBundles]);

  // Section 3: Live Preview Samples (10 items)
  const previewSamples = useMemo(() => {
    return reelsBundles.slice(0, 10).map((b, i) => ({
      ...b,
      sampleTag: i % 4 === 0 ? 'AI Reels' : i % 4 === 1 ? 'Baby Reels' : i % 4 === 2 ? 'Luxury Reels' : 'Health & Life'
    }));
  }, [reelsBundles]);

  // State
  const [selectedPreview, setSelectedPreview] = useState(null);
  const [activePlanTab, setActivePlanTab] = useState('personal');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // All-in-One Plan Checkout
  const handlePlanCheckout = (planType) => {
    const isPersonal = planType === 'personal';
    addToCart({
      id: isPersonal ? 'all-bundles-personal-pass' : 'all-bundles-reseller-pass',
      productId: isPersonal ? 'all-personal' : 'all-reseller',
      type: 'reels-bundle',
      title: isPersonal ? 'All Bundles – Personal Lifetime Access Pass' : 'All Bundles – Commercial Reseller License Pass',
      price: isPersonal ? 549 : 999,
      thumbnail: '/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg',
      googleDriveLink: 'https://drive.google.com'
    }, false);
    navigate('/checkout');
  };

  return (
    <div className="space-y-6 sm:space-y-10 pb-24 sm:pb-16">
      
      {/* ========================================================
          TOP DEAL BANNER (Exact Match with Screenshot)
         ======================================================== */}
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 overflow-hidden">
        <Link 
          to="/product/reels-bundle/rb-2000-gta-6-viral-reels"
          className="w-full flex items-center justify-between gap-2 p-2.5 sm:py-2.5 sm:px-4 rounded-2xl bg-gradient-to-r from-slate-950 via-[#7c2d12] to-[#c2410c] text-white shadow-md hover:shadow-lg transition-all border border-orange-500/30 group overflow-hidden"
        >
          <div className="flex items-center gap-2 min-w-0 max-w-full overflow-hidden">
            <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-black uppercase tracking-wider shrink-0 flex items-center gap-1 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse inline-block"></span>
              HOT
            </span>
            <span className="text-xs sm:text-[13px] font-bold truncate block min-w-0 text-white">
              🔥 <strong className="text-amber-200">GTA 6 Viral Reels Bundle (2000+)</strong> — Ready to Upload 4K Pack
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs sm:text-sm font-black text-amber-300">₹99</span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart({
                  id: 'rb-2000-gta-6-viral-reels',
                  productId: 'rb-2000-gta-6-viral-reels',
                  type: 'reels-bundle',
                  title: '2000+ GTA 6 Viral Reels Bundle – Ready to Upload 4K No Watermark Videos',
                  price: 99,
                  thumbnail: '/images/2000-gta-6-viral-reels-bundle.png',
                  googleDriveLink: 'https://drive.google.com'
                }, false);
                navigate('/checkout');
              }}
              className="px-2.5 py-1 rounded-xl bg-white text-orange-600 font-black text-[11px] sm:text-xs group-hover:bg-amber-300 group-hover:text-slate-950 transition-colors flex items-center gap-1 shadow-xs active:scale-95"
            >
              <span>Get Now</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </Link>
      </div>

      {/* ========================================================
          SECTION 1: HERO SECTION (Exact Screenshot 1:1 Layout)
         ======================================================== */}
      <section className="pt-1 pb-2 sm:pt-4 sm:pb-6">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div 
            className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-white via-[#f0fdfa]/40 to-[#fff7ed]/50 border border-[#a1e3d8] shadow-[0_12px_40px_rgba(161,227,216,0.18)] p-4 sm:p-10 lg:px-12 lg:py-11 overflow-hidden"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(161, 227, 216, 0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(161, 227, 216, 0.28) 1px, transparent 1px)',
              backgroundSize: '26px 26px'
            }}
          >
            {/* Soft Ambient Mesh Glows (Mint + Orange) */}
            <div 
              className="pointer-events-none absolute -right-16 top-0 bottom-0 w-full lg:w-[58%] z-0"
              style={{
                background: 'radial-gradient(circle at 65% 48%, rgba(255, 107, 0, 0.16) 0%, rgba(161, 227, 216, 0.22) 38%, rgba(240, 253, 250, 0.3) 68%, transparent 100%)'
              }}
            />
            <div className="pointer-events-none absolute -left-12 -bottom-24 w-80 h-60 rounded-full bg-[#a1e3d8]/35 blur-2xl z-0" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-6 items-center">
              
              {/* Left Column: Headlines & CTAs */}
              <div className="lg:col-span-7 space-y-3.5 sm:space-y-6">
                
                {/* Top Pill Badge (Matches Screenshot) */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#a1e3d8]/40 border border-[#a1e3d8] text-teal-950 text-[11px] sm:text-xs font-black tracking-wide uppercase shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shrink-0" />
                  <span>INDIA'S #1 REEL BUNDLE STORE • DIZOZET</span>
                </div>

                {/* H1 Title (Exact Text & Orange Highlights from Screenshot) */}
                <div>
                  <h1 className="text-[28px] sm:text-[44px] lg:text-[54px] font-black text-slate-950 tracking-[-0.03em] leading-[1.08]">
                    Download Viral Reels<br className="hidden sm:inline" />
                    Bundles for <span className="text-orange-600">Creators in</span><br />
                    <span className="text-orange-600">India.</span>
                  </h1>
                  <div className="text-[24px] sm:text-[38px] lg:text-[46px] font-black tracking-[-0.03em] leading-[1.08] mt-1.5 flex items-center min-h-[34px] sm:min-h-[52px]">
                    <span className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-500 bg-clip-text text-transparent pb-1">
                      Ready to Post.
                    </span>
                    <span className="w-[2.5px] h-[0.88em] bg-orange-500 ml-1.5 inline-block animate-pulse shrink-0" />
                  </div>
                </div>

                {/* Subtitle */}
                <p className="text-[13px] sm:text-[15.5px] text-slate-600 font-medium max-w-xl leading-[1.5] sm:leading-[1.6]">
                  Download polished reels bundles for Instagram, YouTube Shorts and Facebook. Pick your niche, preview the content and get instant secure access after purchase.
                </p>

                {/* Action Buttons (#a1e3d8 + Orange + White) */}
                <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5 pt-0.5 sm:pt-1">
                  <Link 
                    to="/shop"
                    className="px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-[12.5px] sm:text-[14px] flex items-center justify-center gap-1.5 sm:gap-2.5 shadow-[0_10px_24px_rgba(249,115,22,0.35)] hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg bg-white/20 flex items-center justify-center text-[10px] sm:text-xs leading-none shrink-0">▣</span>
                    <span className="truncate">Browse Bundles</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  </Link>

                  <a 
                    href="#rbui-preview"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('rbui-preview')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-white text-slate-900 border-2 border-[#a1e3d8] font-extrabold text-[12.5px] sm:text-[14px] flex items-center justify-center gap-1.5 sm:gap-2.5 shadow-xs hover:shadow-md transition-all hover:bg-[#a1e3d8]/20 active:scale-95"
                  >
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-slate-950 flex items-center justify-center text-white shrink-0">
                      <Play className="w-2 h-2 sm:w-2.5 sm:h-2.5 fill-white ml-0.5" />
                    </div>
                    <span className="truncate">View Previews</span>
                  </a>
                </div>

                {/* 3 Metric Cards (Desktop) */}
                <div className="hidden lg:grid grid-cols-3 gap-3.5 pt-3 max-w-xl">
                  
                  {/* Card 1: Orange */}
                  <div className="relative overflow-hidden p-3.5 rounded-[20px] bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 text-white flex flex-col items-center text-center shadow-[0_10px_24px_rgba(249,115,22,0.25)]">
                    <div className="absolute -right-5 -bottom-6 w-20 h-20 rounded-full bg-white/12 pointer-events-none" />
                    <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/25 flex items-center justify-center shrink-0 mb-1">
                      <FolderKanban className="w-4 h-4 text-white" />
                    </div>
                    <div className="leading-tight relative z-10">
                      <div className="text-[20px] font-black tracking-tight">135</div>
                      <div className="text-[10px] font-bold text-white/90 mt-0.5">Published Bundles</div>
                    </div>
                  </div>

                  {/* Card 2: Slate & #a1e3d8 */}
                  <div className="relative overflow-hidden p-3.5 rounded-[20px] bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 text-white flex flex-col items-center text-center shadow-[0_10px_24px_rgba(15,23,42,0.3)]">
                    <div className="absolute -right-5 -bottom-6 w-20 h-20 rounded-full bg-white/10 pointer-events-none" />
                    <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mb-1">
                      <Film className="w-4 h-4 text-[#a1e3d8]" />
                    </div>
                    <div className="leading-tight relative z-10">
                      <div className="text-[20px] font-black tracking-tight text-[#a1e3d8]">192K+</div>
                      <div className="text-[10px] font-bold text-slate-300 mt-0.5">Ready-to-Post Reels</div>
                    </div>
                  </div>

                  {/* Card 3: #a1e3d8 Mint */}
                  <div className="relative overflow-hidden p-3.5 rounded-[20px] bg-[#a1e3d8] text-teal-950 border border-teal-300 flex flex-col items-center text-center shadow-[0_10px_24px_rgba(161,227,216,0.3)]">
                    <div className="absolute -right-5 -bottom-6 w-20 h-20 rounded-full bg-white/25 pointer-events-none" />
                    <div className="w-9 h-9 rounded-xl bg-white/50 border border-white/60 flex items-center justify-center shrink-0 mb-1">
                      <ShieldCheck className="w-4 h-4 text-teal-900" />
                    </div>
                    <div className="leading-tight relative z-10">
                      <div className="text-[16px] font-black tracking-tight leading-none text-teal-950">Up to 1080P</div>
                      <div className="text-[10px] font-extrabold text-teal-900 mt-1">Maximum Quality</div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Right Column: 3 Phone Mockups (Matches Screenshot Exactly: Ulti Duniya, Mad Scientist with Orange Border, Sheru Bhai) */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center relative mt-1 sm:mt-0">
                <div 
                  className="pointer-events-none absolute inset-0 -m-6 rounded-full opacity-90 z-0"
                  style={{
                    background: 'radial-gradient(circle at 50% 50%, rgba(255, 107, 0, 0.25) 0%, rgba(161, 227, 216, 0.25) 45%, transparent 72%)'
                  }}
                />

                <div className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] h-[240px] sm:h-[310px] lg:h-[345px] flex items-center justify-center">
                  
                  {/* Left Mockup Phone: 1000+ Ulti Pulti Duniya AI Reels (-8deg tilt) */}
                  <div 
                    onClick={() => setSelectedPreview({
                      id: 'ulti-pulti-duniya',
                      title: '1000+ Ulti Pulti Duniya / Ulti Duniya / Reverse World AI Reels Bundle',
                      price: 99,
                      thumbnail: '/images/1000-ulti-pulti-duniya-ulti-duniya-reverse-world-ai-reels-bundle-2.png',
                      category: 'AI Reels'
                    })}
                    className="absolute z-10 w-[104px] sm:w-[142px] lg:w-[162px] aspect-[9/16] rounded-[16px] sm:rounded-[24px] overflow-hidden shadow-[0_12px_28px_rgba(30,15,70,0.2)] sm:shadow-[0_20px_45px_rgba(30,15,70,0.22)] border-[3.5px] sm:border-[5px] border-white transform -rotate-[8deg] -translate-x-[52px] sm:-translate-x-[72px] lg:-translate-x-[82px] translate-y-1 sm:translate-y-2 transition-all hover:scale-105 duration-500 block bg-slate-900 group cursor-pointer"
                  >
                    <img 
                      src="/images/1000-ulti-pulti-duniya-ulti-duniya-reverse-world-ai-reels-bundle-2.png" 
                      alt="1000+ Ulti Pulti Duniya AI Reels"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent flex flex-col justify-between p-2 sm:p-3 text-white">
                      <div />
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/95 shadow-md flex items-center justify-center mx-auto text-orange-600">
                        <Play className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-orange-600 ml-0.5" />
                      </div>
                      <div>
                        <span className="text-[7px] sm:text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-[#a1e3d8] block mb-0.5">HOT PREVIEW</span>
                        <p className="text-[9px] sm:text-[11px] font-extrabold text-white line-clamp-2 leading-tight">1000+ Ulti Pulti Duniya AI Reels</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Mockup Phone: 3000+ Sheru Bhai / Mad Reels (+8deg tilt) */}
                  <div 
                    onClick={() => setSelectedPreview({
                      id: 'sheru-bhai',
                      title: '3000+ Sheru Bhai Mega Reel Bundle Pack – Viral Comedy',
                      price: 99,
                      thumbnail: '/images/1500-ai-funny-kids-reels-bundle-4-2-768x576.jpg',
                      category: 'Comedy Reels'
                    })}
                    className="absolute z-10 w-[104px] sm:w-[142px] lg:w-[162px] aspect-[9/16] rounded-[16px] sm:rounded-[24px] overflow-hidden shadow-[0_12px_28px_rgba(30,15,70,0.2)] sm:shadow-[0_20px_45px_rgba(30,15,70,0.22)] border-[3.5px] sm:border-[5px] border-white transform rotate-[8deg] translate-x-[52px] sm:translate-x-[72px] lg:translate-x-[82px] translate-y-1 sm:translate-y-2 transition-all hover:scale-105 duration-500 block bg-slate-900 group cursor-pointer"
                  >
                    <img 
                      src="/images/1500-ai-funny-kids-reels-bundle-4-2-768x576.jpg" 
                      alt="Sheru Bhai Reels"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent flex flex-col justify-between p-2 sm:p-3 text-white">
                      <div />
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/95 shadow-md flex items-center justify-center mx-auto text-orange-600">
                        <Play className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-orange-600 ml-0.5" />
                      </div>
                      <div>
                        <span className="text-[7px] sm:text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-[#a1e3d8] block mb-0.5">PREVIEW</span>
                        <p className="text-[9px] sm:text-[11px] font-extrabold text-white line-clamp-2 leading-tight">3000+ Sheru Bhai Mega Reel Pack</p>
                      </div>
                    </div>
                  </div>

                  {/* Center Mockup Phone: 1500+ Mad Scientist Reels (Matches Screenshot with Orange Frame & Play Button) */}
                  <div 
                    onClick={() => setSelectedPreview({
                      id: 'mad-scientist',
                      title: '1500+ Mad Scientist Reels Bundle – AI Story & Pookie Voice Videos',
                      price: 99,
                      thumbnail: '/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg',
                      category: 'AI Story Reels'
                    })}
                    className="relative z-20 w-[126px] sm:w-[170px] lg:w-[195px] aspect-[9/16] rounded-[20px] sm:rounded-[26px] overflow-hidden shadow-[0_16px_36px_rgba(255,107,0,0.3)] sm:shadow-[0_26px_60px_rgba(255,107,0,0.38)] border-[4.5px] sm:border-[6px] border-orange-500 -translate-y-1 sm:-translate-y-2 transition-all hover:scale-[1.04] duration-500 block bg-slate-900 group cursor-pointer"
                  >
                    <img 
                      src="/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg" 
                      alt="1500+ Mad Scientist Reels Bundle"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent flex flex-col justify-between p-2.5 sm:p-3.5 text-white">
                      <div />
                      <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white shadow-xl flex items-center justify-center mx-auto text-orange-600 group-hover:scale-110 transition-transform">
                        <Play className="w-3 h-3 sm:w-4 sm:h-4 fill-orange-600 ml-0.5" />
                      </div>
                      <div>
                        <span className="text-[7.5px] sm:text-[9px] font-black uppercase tracking-[0.14em] text-amber-300 block mb-0.5 sm:mb-1">HOT PREVIEW</span>
                        <p className="text-[10.5px] sm:text-[12.5px] font-black text-white line-clamp-2 leading-snug">1500+ Mad Scientist Reels Bundle</p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Sub-strip badges (#a1e3d8 & Orange) */}
                <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 mt-2 sm:mt-3">
                  <span className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-extrabold bg-[#a1e3d8] text-teal-950 border border-white shadow-xs">
                    9:16 Vertical
                  </span>
                  <span className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-[11px] font-extrabold bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-xs">
                    1080P Available
                  </span>
                </div>

                {/* 3 Metric Cards (Mobile only) */}
                <div className="grid lg:hidden grid-cols-3 gap-2 pt-2.5 sm:pt-3 w-full max-w-md relative z-10">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white text-center shadow-xs">
                    <div className="text-[14px] sm:text-[16px] font-black">135</div>
                    <div className="text-[8.5px] font-bold text-white/90">Published Bundles</div>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-900 text-white text-center shadow-xs">
                    <div className="text-[14px] sm:text-[16px] font-black text-[#a1e3d8]">192K+</div>
                    <div className="text-[8.5px] font-bold text-slate-300">Ready Reels</div>
                  </div>
                  <div className="p-2 rounded-xl bg-[#a1e3d8] text-teal-950 text-center shadow-xs">
                    <div className="text-[12px] sm:text-[13px] font-black">1080P FHD</div>
                    <div className="text-[8.5px] font-bold text-teal-900">Max Quality</div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: TRENDING BUNDLES CREATORS LOVE (VIRAL PACKS)
         ======================================================== */}
      <section id="trending-packs" className="py-4 sm:py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-4">
          
          {/* Header Bar */}
          <div className="rounded-[20px] bg-gradient-to-r from-slate-950 via-[#1e293b] to-slate-950 p-4 sm:p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_10px_28px_rgba(2,6,23,0.35)] border border-[#a1e3d8]/40">
            <div className="flex items-center gap-3">
              <div className="w-[5px] h-10 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full shrink-0 shadow-[0_0_10px_rgba(255,107,0,0.6)]" />
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight flex items-center gap-2">
                  <span>Trending Bundles Creators Love</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-bold hidden sm:inline-block">
                    VIRAL PACKS
                  </span>
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-300 font-medium mt-0.5">
                  Popular packs creators are choosing right now to blow up their pages.
                </p>
              </div>
            </div>

            <Link 
              to="/shop"
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[#a1e3d8] border border-[#a1e3d8]/40 text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#a1e3d8]" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {trendingBundles.map((product) => (
              <ProductCard key={product.id} product={product} type="reels-bundle" />
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 3: PREVIEW THE REELS BEFORE YOU BUY (LIVE DEMO)
         ======================================================== */}
      <section id="rbui-preview" className="py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-4">
          
          {/* Header Bar */}
          <div className="rounded-[20px] bg-gradient-to-r from-slate-950 via-[#1e293b] to-slate-950 p-4 sm:p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_10px_28px_rgba(2,6,23,0.35)] border border-[#a1e3d8]/40">
            <div className="flex items-center gap-3">
              <div className="w-[5px] h-10 bg-[#a1e3d8] rounded-full shrink-0 shadow-[0_0_10px_rgba(161,227,216,0.6)]" />
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight flex items-center gap-2">
                  <span>Preview the Reels Before You Buy</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#a1e3d8]/20 text-[#a1e3d8] border border-[#a1e3d8]/40 font-bold hidden sm:inline-block">
                    LIVE DEMO
                  </span>
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-300 font-medium mt-0.5">
                  Watch real samples, check video quality, and choose the bundle that fits your content.
                </p>
              </div>
            </div>

            <button 
              onClick={() => setSelectedPreview(previewSamples[0])}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-xs transition-all shrink-0 flex items-center gap-1.5 shadow-md shadow-orange-500/30"
            >
              <Play className="w-3 h-3 fill-white" />
              <span>Explore All Samples</span>
            </button>
          </div>

          {/* Interactive Previews Carousel / Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {previewSamples.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedPreview(item)}
                className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-orange-400 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
              >
                {/* 9:16 Video Thumbnail */}
                <div className="relative aspect-[9/16] bg-slate-900 overflow-hidden">
                  <img
                    src={item.thumbnail || item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = '/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-between p-2.5 text-white">
                    <span className="self-start text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#a1e3d8] text-teal-950 shadow-xs">
                      {item.sampleTag || 'AI Reels'}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white text-orange-600 shadow-md flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                      <Play className="w-3 h-3 fill-orange-600 ml-0.5" />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-300 font-semibold">
                      <span>1080p FHD</span>
                      <span>No Watermark</span>
                    </div>
                  </div>
                </div>

                {/* Card Title & Action */}
                <div className="p-2.5 flex-1 flex flex-col justify-between bg-white space-y-2">
                  <h4 className="font-bold text-[11px] sm:text-xs text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-2 leading-tight">
                    {item.title}
                  </h4>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <span className="text-xs font-black text-slate-900">₹{item.price || 99}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart({
                          id: item.id || `reel-sample-${item.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
                          productId: item.id,
                          type: 'reels-bundle',
                          title: item.title,
                          price: item.price || 99,
                          thumbnail: item.thumbnail || item.image,
                          googleDriveLink: item.googleDriveLink
                        }, false);
                        navigate('/checkout');
                      }}
                      className="text-[10.5px] font-black text-orange-600 hover:text-white bg-orange-50 hover:bg-orange-500 border border-orange-200 hover:border-orange-500 px-2.5 py-1 rounded-lg transition-all flex items-center gap-0.5 active:scale-95"
                    >
                      <span>Buy Now</span>
                      <ArrowRight className="w-2.5 h-2.5 ml-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 4: FRESH REELS, READY TO POST (NEW DROP)
         ======================================================== */}
      <section className="py-4 sm:py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-4">
          
          {/* Header Bar */}
          <div className="rounded-[20px] bg-gradient-to-r from-slate-950 via-[#1e293b] to-slate-950 p-4 sm:p-5 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_10px_28px_rgba(2,6,23,0.35)] border border-orange-500/30">
            <div className="flex items-center gap-3">
              <div className="w-[5px] h-10 bg-orange-500 rounded-full shrink-0 shadow-[0_0_10px_rgba(255,107,0,0.6)]" />
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-tight flex items-center gap-2">
                  <span>Fresh Reels, Ready to Post</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-bold hidden sm:inline-block">
                    NEW DROP
                  </span>
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-300 font-medium mt-0.5">
                  Freshly curated reels bundles to keep your posting schedule consistent and viral.
                </p>
              </div>
            </div>

            <Link 
              to="/shop"
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[#a1e3d8] border border-[#a1e3d8]/40 text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
            >
              <span>View All Catalog</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#a1e3d8]" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4">
            {freshDropBundles.map((product) => (
              <ProductCard key={product.id} product={product} type="reels-bundle" />
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 5: UNLOCK EVERY REELS BUNDLE IN ONE PLAN (#dizozet-plans)
         ======================================================== */}
      <section id="dizozet-plans" className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-slate-950 via-[#182624] to-[#12221f] border border-[#a1e3d8]/40 p-6 sm:p-10 lg:p-12 shadow-2xl text-white relative overflow-hidden">
            
            {/* Background Glows (#a1e3d8 and Orange) */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#a1e3d8]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#a1e3d8]/20 border border-[#a1e3d8]/40 text-[#a1e3d8] text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#a1e3d8]" />
                <span>ALL-IN-ONE MEGA PASS</span>
              </div>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
                Unlock Every Reels Bundle in One Plan
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
                Choose Personal or Reseller access, pay once, and unlock every bundle included with your plan.
              </p>

              {/* Tab Switcher */}
              <div className="inline-flex p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-inner max-w-md w-full justify-center gap-1 mt-2">
                <button
                  onClick={() => setActivePlanTab('personal')}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                    activePlanTab === 'personal'
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Personal Access
                </button>
                <button
                  onClick={() => setActivePlanTab('reseller')}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                    activePlanTab === 'reseller'
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Reseller Commercial License
                </button>
              </div>

              {/* Plan Card */}
              <div className="mt-6 pt-4 max-w-2xl mx-auto bg-white/5 border border-[#a1e3d8]/30 backdrop-blur-xl rounded-[28px] p-6 sm:p-8 text-left space-y-6">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#a1e3d8] block mb-1">
                      {activePlanTab === 'personal' ? 'POPULAR PERSONAL ACCESS' : 'COMMERCIAL RESELLER LICENSE'}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      {activePlanTab === 'personal' ? 'All Bundles – Personal Use' : 'All Bundles – Commercial Reseller Rights'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {activePlanTab === 'personal' 
                        ? 'Premium ready-to-post reels for your own pages and channels.'
                        : 'Full commercial resale license to sell directly to clients & keep 100% profit.'}
                    </p>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-black bg-orange-500/20 text-orange-400 border border-orange-500/40 inline-block mb-1">
                      {activePlanTab === 'personal' ? '79% OFF' : '80% OFF'}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black text-white">
                        ₹{activePlanTab === 'personal' ? '549' : '999'}
                      </span>
                      <span className="text-sm text-slate-400 line-through">
                        ₹{activePlanTab === 'personal' ? '2599' : '4999'}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 block">Pay once • Instant Google Drive access</span>
                  </div>
                </div>

                {/* Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-200">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#a1e3d8] shrink-0" />
                    <span>Access to 135+ published reels bundles</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#a1e3d8] shrink-0" />
                    <span>192,000+ vertical video clips in 1080p FHD</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#a1e3d8] shrink-0" />
                    <span>100% Watermark-Free & Unbranded</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#a1e3d8] shrink-0" />
                    <span>Instant Google Drive folder access</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#a1e3d8] shrink-0" />
                    <span>
                      {activePlanTab === 'personal' ? 'Lifetime personal channels usage' : 'Commercial resell license (Keep 100% profits)'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#a1e3d8] shrink-0" />
                    <span>Free future bundle updates added directly</span>
                  </div>
                </div>

                {/* Action CTA */}
                <button
                  onClick={() => handlePlanCheckout(activePlanTab)}
                  className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-xl shadow-orange-500/30 active:scale-98 transition-all"
                >
                  <Zap className="w-5 h-5 fill-white" />
                  <span>
                    Get {activePlanTab === 'personal' ? 'Personal Access for ₹549' : 'Reseller License for ₹999'}
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </button>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6: UPCOMING REELS BUNDLES TICKER
         ======================================================== */}
      <section className="py-4 border-y border-slate-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-4 overflow-hidden">
          <div className="shrink-0 flex items-center gap-2 text-orange-600 font-black text-xs uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
            <span>Upcoming Bundles</span>
          </div>
          <div className="flex items-center gap-6 overflow-x-auto [scrollbar-width:none] py-1 text-xs font-semibold text-slate-700">
            {upcomingBundlesList.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 shrink-0 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full">
                <span className="font-bold text-slate-900">{item.title}</span>
                <span className="text-[10px] text-orange-600 font-extrabold">{item.count}</span>
                <span className="text-[9px] bg-[#a1e3d8] text-teal-950 px-1.5 py-0.2 rounded font-extrabold">{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7: CREATOR GROWTH IN REAL NUMBERS (PROVEN PROOF)
         ======================================================== */}
      <section id="creator-proof" className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-orange-600 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full">
              📊 PROVEN RESULTS
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-950">
              Creator Growth in Real Numbers
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              See how creators and page owners are dominating the algorithm with our ready-to-post reels.
            </p>
          </div>

          {/* 4 Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-center">
              <div className="text-2xl sm:text-4xl font-black text-orange-600">14.2M+</div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Organic Views Generated</div>
            </div>
            <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-center">
              <div className="text-2xl sm:text-4xl font-black text-slate-900">3,850+</div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Creators & Agencies</div>
            </div>
            <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-center">
              <div className="text-2xl sm:text-4xl font-black text-amber-500 flex items-center justify-center gap-1">
                <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                <span>4.9 / 5</span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-700 mt-1">Average User Rating</div>
            </div>
            <div className="p-4 sm:p-6 rounded-2xl bg-white border border-[#a1e3d8] bg-[#a1e3d8]/15 shadow-sm text-center">
              <div className="text-2xl sm:text-4xl font-black text-teal-900">100%</div>
              <div className="text-xs sm:text-sm font-bold text-teal-950 mt-1">Watermark-Free HD</div>
            </div>
          </div>

          {/* Real Creator Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {(reviews && reviews.length > 0 ? reviews : customerReviews).slice(0, 3).map((rev) => (
              <div 
                key={rev.id} 
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black text-orange-700 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-full">
                      {rev.metric || '+95K Followers in 30 Days'}
                    </span>
                    <div className="flex text-amber-400">
                      {[...Array(Number(rev.rating) || 5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-900">
                    "{rev.title}"
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {rev.comment}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-extrabold text-slate-900 block">{rev.name}</span>
                    <span className="text-slate-400 text-[11px]">
                      {rev.handle ? `${rev.handle} • ` : ''}{rev.followers || rev.role || 'Verified Creator'}
                    </span>
                  </div>
                  <span className="text-[10px] text-teal-800 font-extrabold bg-[#a1e3d8]/40 px-2 py-0.5 rounded border border-[#a1e3d8]">
                    Verified Buyer
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 8: WHY CHOOSE US & FAQ ACCORDION
         ======================================================== */}
      <section id="why-us" className="py-8 sm:py-14 border-t border-slate-200/80 bg-slate-50/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-black uppercase tracking-wider text-orange-600 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full">
              GOT QUESTIONS?
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Frequently Asked Questions • Dizozet Reel Bundle Store
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Everything you need to know about downloading, posting, and monetizing your reels.
            </p>
          </div>

          {/* Accordion */}
          <div className="space-y-3">
            {generalFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-orange-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="p-4 sm:p-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Support Banner */}
          <div className="p-4 sm:p-6 rounded-2xl bg-white border border-[#a1e3d8] text-center space-y-2 shadow-xs">
            <p className="text-xs sm:text-sm font-bold text-slate-900">
              Still have questions? Our WhatsApp creator team is online 24/7.
            </p>
            <a
              href="https://wa.me/917895768118?text=Hi%20Dizozet%2C%20I%20have%20a%20question"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs shadow-xs transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp (+91 78957 68118)</span>
            </a>
          </div>

        </div>
      </section>

      {/* Preview Modal Component */}
      {selectedPreview && (
        <ReelPreviewModal
          previewItem={selectedPreview}
          onClose={() => setSelectedPreview(null)}
        />
      )}

    </div>
  );
}
