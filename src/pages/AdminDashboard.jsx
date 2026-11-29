import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard,
  ShoppingCart,
  Tv, 
  Film, 
  Download, 
  Star, 
  Tag, 
  Palette,
  Settings, 
  ShieldCheck, 
  Sun, 
  Moon, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  X, 
  Send,
  Bot,
  DollarSign, 
  TrendingUp, 
  RefreshCw,
  Save,
  MessageCircle,
  Lock,
  Key,
  Eye,
  EyeOff,
  ExternalLink,
  FileSpreadsheet,
  ChevronRight,
  User,
  AlertTriangle,
  UploadCloud,
  Copy,
  Layers,
  CheckCircle2,
  Clock,
  LogOut,
  Menu,
  ArrowRight,
  Sparkles,
  Filter,
  BarChart3,
  Sliders,
  Smartphone,
  QrCode,
  Zap,
  Award,
  Activity,
  Globe,
  Server,
  Share2,
  CheckCheck,
  CreditCard,
  Target,
  Calendar,
  Folder,
  FolderCheck,
  CheckSquare,
  Square,
  Video,
  Play,
  Briefcase,
  Building2,
  Percent
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { syncSettingsToFirestore, fetchSettingsFromFirestore, fetchProductsFromFirestore } from '../services/firebase';

export default function AdminDashboard() {
  const { 
    subscriptions, 
    reelsBundles, 
    digitalProducts, 
    orders, 
    storeConfig, 
    setStoreConfig,
    coupons,
    addCoupon,
    updateCoupon,
    deleteCoupon,
    reviews,
    addReview,
    updateReview,
    deleteReview,
    previewVideos,
    addPreviewVideo,
    updatePreviewVideo,
    deletePreviewVideo,
    adminPassword,
    isAdminAuthenticated,
    loginAdmin,
    logoutAdmin,
    changeAdminPassword,
    addProduct, 
    updateProduct, 
    deleteProduct,
    updateOrderStatus,
    deleteOrder,
    addManualOrder,
    exportStoreBackup,
    importStoreBackup,
    resetAllDataToDefault
  } = useStore();

  // Theme State: 'dark' or 'light'
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('digivault_admin_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('digivault_admin_theme', nextTheme);
  };

  // Sidebar Open State on Mobile
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Active Tab
  const [activeTab, setActiveTab] = useState('overview'); 
  // 'overview', 'orders', 'reels', 'digital', 'reviews', 'coupons', 'banner', 'appearance', 'settings', 'security'

  // Global & Tab States
  const [searchTerm, setSearchTerm] = useState('');
  const [successToast, setSuccessToast] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [orderDateRange, setOrderDateRange] = useState('all');
  const [orderAgencyFilter, setOrderAgencyFilter] = useState('All');
  const [mobileHeaderMenuOpen, setMobileHeaderMenuOpen] = useState(false);

  // Login Gate State
  const [loginPasswordInput, setLoginPasswordInput] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Multi-Brand Workspace Portal Selector: null (shows brand choice screen) | 'dizozet' | 'dizopulse'
  const [selectedPortal, setSelectedPortal] = useState(() => {
    try {
      return sessionStorage.getItem('dizo_selected_portal') || null;
    } catch {
      return null;
    }
  });

  const selectPortal = (portalKey) => {
    setSelectedPortal(portalKey);
    try {
      if (portalKey) {
        sessionStorage.setItem('dizo_selected_portal', portalKey);
      } else {
        sessionStorage.removeItem('dizo_selected_portal');
      }
    } catch {}
  };

  const handleAdminLogout = () => {
    selectPortal(null);
    logoutAdmin();
  };

  // Dizo Pulse Notes State (persisted locally)
  const [dizoPulseNotes, setDizoPulseNotes] = useState(() => {
    try {
      return localStorage.getItem('dizo_pulse_scratch_notes') || '';
    } catch {
      return '';
    }
  });

  // Modals
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [productModalType, setProductModalType] = useState('reels-bundle');
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);
  const [isAddReviewModalOpen, setIsAddReviewModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [isAddCouponModalOpen, setIsAddCouponModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [isManualOrderModalOpen, setIsManualOrderModalOpen] = useState(false);

  // All-in-One Mega Pass Form State
  const [plansForm, setPlansForm] = useState(() => ({
    badge: storeConfig?.allInOnePlan?.badge || "ALL-IN-ONE MEGA PASS",
    title: storeConfig?.allInOnePlan?.title || "Unlock Every Reels Bundle in One Plan",
    subtitle: storeConfig?.allInOnePlan?.subtitle || "Choose Personal or Reseller access, pay once, and unlock every bundle with instant Google Drive delivery.",
    personalTitle: storeConfig?.allInOnePlan?.personalTitle || "All Bundles – Personal Use",
    personalBadge: storeConfig?.allInOnePlan?.personalBadge || "POPULAR PERSONAL ACCESS",
    personalDescription: storeConfig?.allInOnePlan?.personalDescription || "Premium ready-to-post reels for your own pages and channels.",
    personalPrice: storeConfig?.allInOnePlan?.personalPrice ?? 549,
    personalOriginalPrice: storeConfig?.allInOnePlan?.personalOriginalPrice ?? 2599,
    personalDiscount: storeConfig?.allInOnePlan?.personalDiscount || "79% OFF",
    personalFeaturesText: (storeConfig?.allInOnePlan?.personalFeatures || [
      "Access to 165+ published reels bundles",
      "222,000+ vertical video clips in 1080p FHD",
      "100% Watermark-Free & Unbranded",
      "Instant Google Drive folder access",
      "Lifetime personal channels usage",
      "Free future bundle updates added directly"
    ]).join('\n'),
    resellerTitle: storeConfig?.allInOnePlan?.resellerTitle || "All Bundles – Commercial Reseller Rights",
    resellerBadge: storeConfig?.allInOnePlan?.resellerBadge || "COMMERCIAL RESELLER LICENSE",
    resellerDescription: storeConfig?.allInOnePlan?.resellerDescription || "Full commercial resale license to sell directly to clients & keep 100% profit.",
    resellerPrice: storeConfig?.allInOnePlan?.resellerPrice ?? 999,
    resellerOriginalPrice: storeConfig?.allInOnePlan?.resellerOriginalPrice ?? 4999,
    resellerDiscount: storeConfig?.allInOnePlan?.resellerDiscount || "80% OFF",
    resellerFeaturesText: (storeConfig?.allInOnePlan?.resellerFeatures || [
      "Access to 165+ published reels bundles",
      "222,000+ vertical video clips in 1080p FHD",
      "100% Watermark-Free & Unbranded",
      "Instant Google Drive folder access",
      "Commercial resell license (Keep 100% profits)",
      "Free future bundle updates added directly"
    ]).join('\n'),
    whatsappNumber: storeConfig?.allInOnePlan?.whatsappNumber || "917895768118",
    whatsappButtonText: storeConfig?.allInOnePlan?.whatsappButtonText || "Order on WhatsApp (Instant Drive Access)"
  }));

  // Sync plansForm when storeConfig updates
  useEffect(() => {
    if (storeConfig?.allInOnePlan) {
      const p = storeConfig.allInOnePlan;
      setPlansForm({
        badge: p.badge || "ALL-IN-ONE MEGA PASS",
        title: p.title || "Unlock Every Reels Bundle in One Plan",
        subtitle: p.subtitle || "Choose Personal or Reseller access, pay once, and unlock every bundle with instant Google Drive delivery.",
        personalTitle: p.personalTitle || "All Bundles – Personal Use",
        personalBadge: p.personalBadge || "POPULAR PERSONAL ACCESS",
        personalDescription: p.personalDescription || "Premium ready-to-post reels for your own pages and channels.",
        personalPrice: p.personalPrice ?? 549,
        personalOriginalPrice: p.personalOriginalPrice ?? 2599,
        personalDiscount: p.personalDiscount || "79% OFF",
        personalFeaturesText: (p.personalFeatures || []).join('\n'),
        resellerTitle: p.resellerTitle || "All Bundles – Commercial Reseller Rights",
        resellerBadge: p.resellerBadge || "COMMERCIAL RESELLER LICENSE",
        resellerDescription: p.resellerDescription || "Full commercial resale license to sell directly to clients & keep 100% profit.",
        resellerPrice: p.resellerPrice ?? 999,
        resellerOriginalPrice: p.resellerOriginalPrice ?? 4999,
        resellerDiscount: p.resellerDiscount || "80% OFF",
        resellerFeaturesText: (p.resellerFeatures || []).join('\n'),
        whatsappNumber: p.whatsappNumber || "917895768118",
        whatsappButtonText: p.whatsappButtonText || "Order on WhatsApp (Instant Drive Access)"
      });
    }
  }, [storeConfig?.allInOnePlan]);

  const handleSaveAllInOnePlan = (e) => {
    e?.preventDefault();
    const personalFeatures = plansForm.personalFeaturesText.split('\n').map(s => s.trim()).filter(Boolean);
    const resellerFeatures = plansForm.resellerFeaturesText.split('\n').map(s => s.trim()).filter(Boolean);
    const updatedPlan = {
      badge: plansForm.badge,
      title: plansForm.title,
      subtitle: plansForm.subtitle,
      personalTitle: plansForm.personalTitle,
      personalBadge: plansForm.personalBadge,
      personalDescription: plansForm.personalDescription,
      personalPrice: Number(plansForm.personalPrice) || 549,
      personalOriginalPrice: Number(plansForm.personalOriginalPrice) || 2599,
      personalDiscount: plansForm.personalDiscount,
      personalFeatures,
      resellerTitle: plansForm.resellerTitle,
      resellerBadge: plansForm.resellerBadge,
      resellerDescription: plansForm.resellerDescription,
      resellerPrice: Number(plansForm.resellerPrice) || 999,
      resellerOriginalPrice: Number(plansForm.resellerOriginalPrice) || 4999,
      resellerDiscount: plansForm.resellerDiscount,
      resellerFeatures,
      whatsappNumber: (plansForm.whatsappNumber || '917895768118').trim(),
      whatsappButtonText: plansForm.whatsappButtonText
    };
    const updatedConfig = {
      ...storeConfig,
      allInOnePlan: updatedPlan
    };
    setStoreConfig(updatedConfig);
    syncSettingsToFirestore(updatedConfig);
    showNotification('All-in-One Mega Pass pricing & settings saved!');
  };

  // Live Demo Preview Videos States
  const [isAddPreviewModalOpen, setIsAddPreviewModalOpen] = useState(false);
  const [editingPreview, setEditingPreview] = useState(null);
  const [testPlayingVideo, setTestPlayingVideo] = useState(null);
  const [previewForm, setPreviewForm] = useState({
    title: '',
    category: 'AI Reels',
    thumbnail: '',
    videoUrl: '',
    price: 99,
    bundleId: '',
    quality: '1080p FHD',
    watermark: 'No Watermark'
  });

  const handleSaveAddPreview = (e) => {
    e.preventDefault();
    if (!previewForm.title.trim()) {
      alert('Please enter a title for the preview video.');
      return;
    }
    addPreviewVideo({
      ...previewForm,
      price: Number(previewForm.price) || 99
    });
    showNotification('New preview video added to Live Demo section!');
    setIsAddPreviewModalOpen(false);
    setPreviewForm({
      title: '',
      category: 'AI Reels',
      thumbnail: '',
      videoUrl: '',
      price: 99,
      bundleId: '',
      quality: '1080p FHD',
      watermark: 'No Watermark'
    });
  };

  const handleSaveEditPreview = (e) => {
    e.preventDefault();
    if (!editingPreview) return;
    updatePreviewVideo(editingPreview.id, editingPreview);
    showNotification('Preview video updated successfully!');
    setEditingPreview(null);
  };

  const handleDeletePreview = (id) => {
    if (window.confirm('Are you sure you want to remove this preview video from the homepage?')) {
      deletePreviewVideo(id);
      showNotification('Preview video deleted.');
    }
  };

  // Password Change State
  const [pwdForm, setPwdForm] = useState({ current: '', newPwd: '', confirm: '' });
  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [pwdError, setPwdError] = useState('');

  // Settings & Appearance Forms
  const [settingsForm, setSettingsForm] = useState(() => {
    const localToken = typeof window !== 'undefined' ? (localStorage.getItem('digivault_telegram_bot_token') || '') : '';
    const localChatId = typeof window !== 'undefined' ? (localStorage.getItem('digivault_telegram_chat_id') || '') : '';
    return {
      ...storeConfig,
      telegramBotToken: storeConfig.telegramBotToken || localToken || '',
      telegramChatId: storeConfig.telegramChatId || localChatId || ''
    };
  });

  // Sync settingsForm whenever storeConfig updates from Firestore
  useEffect(() => {
    if (storeConfig) {
      const localToken = localStorage.getItem('digivault_telegram_bot_token') || '';
      const localChatId = localStorage.getItem('digivault_telegram_chat_id') || '';
      setSettingsForm(prev => ({
        ...prev,
        ...storeConfig,
        telegramBotToken: storeConfig.telegramBotToken || localToken || prev.telegramBotToken || '',
        telegramChatId: storeConfig.telegramChatId || localChatId || prev.telegramChatId || ''
      }));
    }
  }, [storeConfig]);
  const [testingTelegram, setTestingTelegram] = useState(false);
  const [telegramTestStatus, setTelegramTestStatus] = useState('');

  const handleTestTelegramNotification = async () => {
    if (!settingsForm.telegramBotToken || !settingsForm.telegramChatId) {
      setTelegramTestStatus('⚠️ Please enter both Telegram Bot Token and Chat ID first.');
      return;
    }
    setTestingTelegram(true);
    setTelegramTestStatus('⏳ Sending test message to your Telegram...');
    try {
      const res = await fetch('/api/notify-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          isTest: true,
          botToken: settingsForm.telegramBotToken.trim(),
          chatId: String(settingsForm.telegramChatId).trim()
        })
      });
      const data = await res.json();
      if (data.success) {
        setTelegramTestStatus('✅ Success: Test message received on Telegram! Check your app.');
        const updated = {
          ...storeConfig,
          ...settingsForm,
          telegramBotToken: settingsForm.telegramBotToken.trim(),
          telegramChatId: String(settingsForm.telegramChatId).trim(),
          isTelegramNotificationActive: settingsForm.isTelegramNotificationActive !== false
        };
        setStoreConfig(updated);
        localStorage.setItem('digivault_telegram_bot_token', updated.telegramBotToken);
        localStorage.setItem('digivault_telegram_chat_id', updated.telegramChatId);
        syncSettingsToFirestore(updated);
      } else {
        setTelegramTestStatus(`❌ Error: ${data.error || 'Failed to send message.'}`);
      }
    } catch (err) {
      setTelegramTestStatus(`❌ Network error: ${err.message}`);
    } finally {
      setTestingTelegram(false);
    }
  };

  // Full Website Diagnostics & Healthcheck State
  const [checkingHealth, setCheckingHealth] = useState(false);
  const [healthStatus, setHealthStatus] = useState(null);
  const [syncingCloud, setSyncingCloud] = useState(false);

  const handleCheckHealth = async () => {
    setCheckingHealth(true);
    const start = Date.now();
    try {
      const res = await fetch('/api/health');
      const latency = Date.now() - start;
      const data = await res.json();
      setHealthStatus({
        status: res.status,
        ok: res.ok,
        latency,
        data,
        checkedAt: new Date().toLocaleTimeString()
      });
      showNotification(`API Health: 200 OK (${latency}ms)`);
    } catch (err) {
      setHealthStatus({
        status: 500,
        ok: false,
        latency: Date.now() - start,
        error: err.message,
        checkedAt: new Date().toLocaleTimeString()
      });
    } finally {
      setCheckingHealth(false);
    }
  };

  const handleSyncWithCloud = async () => {
    setSyncingCloud(true);
    try {
      const settings = await fetchSettingsFromFirestore();
      if (settings) {
        setStoreConfig(prev => ({ ...prev, ...settings, storeName: 'Dizozet' }));
      }
      showNotification('Synced store settings with Cloud Firestore!');
    } catch (err) {
      showNotification(`Sync note: ${err.message}`);
    } finally {
      setSyncingCloud(false);
    }
  };

  // One-click Resend Telegram Alert for Any Order
  const handleResendTelegramForOrder = async (order) => {
    try {
      showNotification(`Sending Telegram alert for ${order.orderId}...`);
      const res = await fetch('/api/notify-telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order })
      });
      const data = await res.json();
      if (data.success) {
        showNotification(`Telegram alert delivered for ${order.orderId}!`);
      } else {
        alert(`Telegram Alert Notice: ${data.error || 'Failed to dispatch alert'}`);
      }
    } catch (err) {
      alert(`Network error dispatching Telegram alert: ${err.message}`);
    }
  };

  // One-click Copy Google Drive Links for Order
  const handleCopyDriveLinks = (order) => {
    const lines = [];
    (order.items || []).forEach(i => {
      lines.push(`📦 Bundle: ${i.title}`);
      const primary = i.googleDriveLink || i.downloadUrl || storeConfig.masterDriveLink || 'https://drive.google.com';
      lines.push(`  📂 Primary Drive: ${primary}`);
      if (i.backupDriveLink) lines.push(`  🗂️ Backup Folder: ${i.backupDriveLink}`);
      if (i.bonusAudioLink) lines.push(`  🎵 Bonus Audio: ${i.bonusAudioLink}`);
      if (i.canvaTemplatesLink) lines.push(`  🎨 Canva Templates: ${i.canvaTemplatesLink}`);
    });
    const textToCopy = lines.length > 0 ? lines.join('\n') : (storeConfig.masterDriveLink || 'https://drive.google.com');
    navigator.clipboard.writeText(textToCopy);
    showNotification(`Download folder & backup links for ${order.orderId} copied!`);
  };
  const [appearanceForm, setAppearanceForm] = useState({
    storeName: storeConfig.storeName || 'Dizozet',
    storeTagline: storeConfig.storeTagline || '222,000+ Viral Reels Bundles & Digital Creator Products',
    primaryColor: storeConfig.primaryColor || '#a1e3d8',
    logoUrl: storeConfig.logoUrl || 'images/dizozet-logo.png'
  });

  // Announcement Banner Form
  const [bannerForm, setBannerForm] = useState({
    announcementText: storeConfig.announcementText || '⚡ FLASH SALE: FLAT 85% OFF TODAY | USE CODE: DIZO85',
    isBannerActive: storeConfig.isBannerActive !== false,
    bannerBg: storeConfig.bannerBg || '#0f172a',
    bannerTextCol: storeConfig.bannerTextCol || '#ffffff'
  });

  // Product Form (Multi-purpose)
  const [productForm, setProductForm] = useState({
    title: '',
    category: 'AI & Productivity',
    badge: 'Popular',
    rating: 5.0,
    reviewCount: 150,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    shortDescription: '',
    description: '',
    plans: [
      { id: 'p-1', name: '1 Year Plan', price: 999, regularPrice: 1999, duration: '365 Days', isPopular: true },
      { id: 'p-2', name: '6 Months Plan', price: 599, regularPrice: 1199, duration: '180 Days', isPopular: false }
    ],
    features: [
      'Full Official Replacement Warranty',
      'Instant WhatsApp Activation: 7895768118'
    ],
    reelCount: 1000,
    personalPrice: 99,
    resellerPrice: 199,
    googleDriveLink: 'https://drive.google.com',
    backupDriveLink: '',
    bonusAudioLink: '',
    canvaTemplatesLink: '',
    fileSize: '45 GB+',
    resolution: '4K Ultra HD (9:16)',
    videoFormat: 'MP4 (No Watermark)',
    bonusFeatures: [
      '100% Watermark Free (Direct Post)',
      'Trending Audio & Beats Synced',
      'Viral Hooks & Captions Bank PDF',
      'Full Resell Rights (MRR License)',
      'Lifetime Cloud Access & Auto Updates'
    ],
    price: 99,
    regularPrice: 499,
    format: 'MP4 / 1080P Full HD (9:16)',
    downloadUrl: 'https://drive.google.com'
  });

  // Review Form
  const [reviewForm, setReviewForm] = useState({
    name: '',
    handle: '@creator',
    followers: '100K Followers',
    role: 'Content Creator, Delhi',
    metric: '+50K Followers in 30 Days',
    rating: 5,
    title: 'Super fast delivery and top quality!',
    comment: 'Instant Google Drive link received and video quality is 1080p full HD!',
    purchasedItem: '222K+ Viral Reels Bundle Mega Pack',
    verified: true
  });

  // Coupon Form
  const [couponForm, setCouponForm] = useState({
    code: '',
    discountPercent: 50,
    minAmount: 99,
    description: 'Special Flash Discount',
    isActive: true
  });

  // Helper for datetime-local input
  const getLocalDateTimeString = (d = new Date()) => {
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  // Manual Order Form (Supports Multi-Agency, Product Selling Price & Incurred Costs)
  const [manualOrderForm, setManualOrderForm] = useState(() => ({
    customerName: '',
    customerEmail: '',
    customerPhone: '+91 ',
    customerCity: '',
    orderDate: getLocalDateTimeString(),
    agency: 'Dizozet Store (Direct)',
    selectedProductId: '',
    itemTitle: '',
    itemType: 'reels-bundle',
    itemPrice: 99,
    itemCost: 0,
    notes: '',
    thumbnail: '',
    googleDriveLink: '',
    paymentMethod: 'UPI / WhatsApp Pay',
    paymentStatus: 'Paid',
    orderStatus: 'Delivered'
  }));

  // Product Search Picker for Manual Order
  const [isProductPickerOpen, setIsProductPickerOpen] = useState(false);
  const [productPickerSearch, setProductPickerSearch] = useState('');

  // Combined searchable catalog list for manual order picker
  const allCatalogProducts = useMemo(() => {
    const list = [];
    
    // 1. All-in-One Plans
    const plan = storeConfig?.allInOnePlan || {};
    list.push({
      id: 'all-personal-pass',
      title: plan.personalTitle || 'All Bundles – Personal Lifetime Access Pass',
      type: 'reels-bundle',
      price: plan.personalPrice ?? 549,
      category: 'All-in-One Pass',
      thumbnail: '/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg',
      googleDriveLink: 'https://drive.google.com'
    });
    list.push({
      id: 'all-reseller-pass',
      title: plan.resellerTitle || 'All Bundles – Commercial Reseller License Pass',
      type: 'reels-bundle',
      price: plan.resellerPrice ?? 999,
      category: 'Commercial MRR Pass',
      thumbnail: '/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg',
      googleDriveLink: 'https://drive.google.com'
    });

    // 2. Reels Bundles
    (reelsBundles || []).forEach(b => {
      list.push({
        id: b.id,
        title: b.title,
        type: 'reels-bundle',
        price: b.price || b.personalPrice || 99,
        category: b.category || 'Reels Bundle',
        thumbnail: b.thumbnail || b.image,
        googleDriveLink: b.googleDriveLink
      });
    });

    // 3. Digital Products
    (digitalProducts || []).forEach(d => {
      list.push({
        id: d.id,
        title: d.title,
        type: 'digital-product',
        price: d.price || (d.plans && d.plans[0] ? d.plans[0].price : 99),
        category: d.category || 'Digital Product',
        thumbnail: d.thumbnail,
        googleDriveLink: d.googleDriveLink
      });
    });

    // 4. Subscriptions
    (subscriptions || []).forEach(s => {
      list.push({
        id: s.id,
        title: s.title,
        type: 'subscription',
        price: s.price || (s.plans && s.plans[0] ? s.plans[0].price : 499),
        category: s.category || 'Subscription',
        thumbnail: s.thumbnail,
        googleDriveLink: s.googleDriveLink
      });
    });

    return list;
  }, [reelsBundles, digitalProducts, subscriptions, storeConfig?.allInOnePlan]);

  const showNotification = (msg) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(''), 3000);
  };

  // ----------------------------------------------------
  // MONTHLY REVENUE TARGET & MONTHLY PRODUCT BREAKDOWN
  // ----------------------------------------------------
  const [isEditingTarget, setIsEditingTarget] = useState(false);
  const [targetInputVal, setTargetInputVal] = useState(() => storeConfig.monthlyTarget || 50000);
  const [selectedMonthFilter, setSelectedMonthFilter] = useState('current'); // 'current', 'all', or 'YYYY-MM'

  const handleSaveMonthlyTarget = (e) => {
    e.preventDefault();
    const val = Number(targetInputVal) || 50000;
    const updated = { ...storeConfig, monthlyTarget: val };
    setStoreConfig(updated);
    try {
      localStorage.setItem('digivault_monthly_target', String(val));
    } catch {}
    syncSettingsToFirestore({ monthlyTarget: val });
    setIsEditingTarget(false);
    showNotification(`Updated monthly target to ${storeConfig.currencySymbol || '₹'}${val.toLocaleString()}!`);
  };

  // Group all orders by month & calculate product-wise metrics
  const monthlyAnalyticsData = useMemo(() => {
    const map = new Map();
    
    orders.forEach(ord => {
      const d = new Date(ord.date || Date.now());
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const key = `${yyyy}-${mm}`;
      const label = d.toLocaleString('en-US', { month: 'long', year: 'numeric' });

      if (!map.has(key)) {
        map.set(key, {
          key,
          label,
          totalRevenue: 0,
          ordersCount: 0,
          paidOrdersCount: 0,
          productsMap: new Map()
        });
      }

      const mData = map.get(key);
      mData.ordersCount += 1;
      const isPaid = ord.paymentStatus === 'Paid' || ord.orderStatus === 'Delivered';
      if (isPaid) {
        mData.paidOrdersCount += 1;
        mData.totalRevenue += Number(ord.total || 0);
      }

      (ord.items || []).forEach(item => {
        const prodId = item.productId || item.id || item.title;
        if (!mData.productsMap.has(prodId)) {
          mData.productsMap.set(prodId, {
            id: prodId,
            title: item.title,
            type: item.type || 'reels-bundle',
            unitsSold: 0,
            revenue: 0,
            thumbnail: item.thumbnail || (item.type === 'digital-product' ? '' : 'https://media-cdn.cosmofeed.com/chat/Neon-4000--Cartoon-Video-Bundle-2026-10-10-03-03-49.png?w=1200&q=75')
          });
        }
        const prod = mData.productsMap.get(prodId);
        const qty = Number(item.quantity) || 1;
        const price = Number(item.price) || 0;
        prod.unitsSold += qty;
        if (isPaid) {
          prod.revenue += (price * qty);
        }
      });
    });

    return Array.from(map.values()).sort((a, b) => b.key.localeCompare(a.key));
  }, [orders]);

  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const currentMonthData = monthlyAnalyticsData.find(m => m.key === currentMonthKey) || {
    key: currentMonthKey,
    label: now.toLocaleString('en-US', { month: 'long', year: 'numeric' }),
    totalRevenue: orders.filter(o => o.date && o.date.startsWith(currentMonthKey) && (o.paymentStatus === 'Paid' || o.orderStatus === 'Delivered')).reduce((s, o) => s + (o.total || 0), 0),
    ordersCount: orders.filter(o => o.date && o.date.startsWith(currentMonthKey)).length,
    paidOrdersCount: orders.filter(o => o.date && o.date.startsWith(currentMonthKey) && (o.paymentStatus === 'Paid' || o.orderStatus === 'Delivered')).length,
    productsMap: new Map()
  };

  const monthlyTargetAmount = Number(storeConfig.monthlyTarget) || 50000;
  const currentMonthEarned = currentMonthData.totalRevenue;
  const targetPercentAchieved = Math.min(100, Math.round((currentMonthEarned / monthlyTargetAmount) * 100));
  const targetRemainingAmount = Math.max(0, monthlyTargetAmount - currentMonthEarned);
  const daysInCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const daysLeftInMonth = Math.max(1, daysInCurrentMonth - now.getDate());
  const dailyRunRateRequired = Math.round(targetRemainingAmount / daysLeftInMonth);

  // Active month product breakdown
  const activeMonthView = selectedMonthFilter === 'all'
    ? null
    : selectedMonthFilter === 'current'
    ? currentMonthData
    : monthlyAnalyticsData.find(m => m.key === selectedMonthFilter) || currentMonthData;

  const activeMonthProductsList = useMemo(() => {
    if (selectedMonthFilter === 'all') {
      const allMap = new Map();
      orders.forEach(ord => {
        const isPaid = ord.paymentStatus === 'Paid' || ord.orderStatus === 'Delivered';
        (ord.items || []).forEach(item => {
          const prodId = item.productId || item.id || item.title;
          if (!allMap.has(prodId)) {
            allMap.set(prodId, {
              id: prodId,
              title: item.title,
              type: item.type || 'reels-bundle',
              unitsSold: 0,
              revenue: 0,
              thumbnail: item.thumbnail || (item.type === 'digital-product' ? '' : 'https://media-cdn.cosmofeed.com/chat/Neon-4000--Cartoon-Video-Bundle-2026-10-10-03-03-49.png?w=1200&q=75')
            });
          }
          const p = allMap.get(prodId);
          const qty = Number(item.quantity) || 1;
          const price = Number(item.price) || 0;
          p.unitsSold += qty;
          if (isPaid) p.revenue += (price * qty);
        });
      });
      return Array.from(allMap.values()).sort((a, b) => b.revenue - a.revenue);
    } else {
      if (!activeMonthView || !activeMonthView.productsMap) return [];
      return Array.from(activeMonthView.productsMap.values()).sort((a, b) => b.revenue - a.revenue);
    }
  }, [selectedMonthFilter, activeMonthView, orders]);

  // ----------------------------------------------------
  // LOGIN SUBMIT
  // ----------------------------------------------------
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    const res = await loginAdmin(loginPasswordInput);
    if (!res.success) {
      setLoginError(res.message);
    } else {
      setLoginPasswordInput('');
      selectPortal(null); // Explicitly prompt to choose brand workspace right after entering password
      showNotification('Master Admin Unlocked! Please choose brand workspace.');
    }
  };

  // ----------------------------------------------------
  // ANALYTICS & SALES REPORT CALCULATIONS
  // ----------------------------------------------------
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const q = searchTerm.toLowerCase();
      const matchSearch = 
        !searchTerm || 
        o.orderId.toLowerCase().includes(q) ||
        (o.agency || '').toLowerCase().includes(q) ||
        (o.customer?.name || '').toLowerCase().includes(q) ||
        (o.customer?.email || '').toLowerCase().includes(q) ||
        (o.customer?.phone || '').toLowerCase().includes(q) ||
        (o.items || []).some(it => (it.title || '').toLowerCase().includes(q));

      const matchStatus = orderStatusFilter === 'All' || o.orderStatus === orderStatusFilter;

      const matchAgency = orderAgencyFilter === 'All' || (o.agency || 'Dizozet Store (Direct)') === orderAgencyFilter;

      let matchDate = true;
      if (orderDateRange !== 'all') {
        const orderDate = new Date(o.date).getTime();
        const now = Date.now();
        if (orderDateRange === 'today') matchDate = (now - orderDate) <= 86400000;
        else if (orderDateRange === 'week') matchDate = (now - orderDate) <= 7 * 86400000;
        else if (orderDateRange === 'month') matchDate = (now - orderDate) <= 30 * 86400000;
      }

      return matchSearch && matchStatus && matchDate && matchAgency;
    });
  }, [orders, searchTerm, orderStatusFilter, orderDateRange, orderAgencyFilter]);

  // Combined Totals (All Dizozet + Partner Agencies together)
  const totalSalesRevenue = filteredOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const totalCostIncurred = filteredOrders.reduce((sum, o) => {
    const c = Number(o.cost) || (o.items || []).reduce((subC, it) => subC + (Number(it.cost) || 0), 0) || 0;
    return sum + c;
  }, 0);
  const totalNetProfit = totalSalesRevenue - totalCostIncurred;
  const overallProfitMargin = totalSalesRevenue > 0 ? Math.round((totalNetProfit / totalSalesRevenue) * 100) : 100;
  const totalOrdersCount = filteredOrders.length;
  const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalSalesRevenue / totalOrdersCount) : 0;
  const deliveredOrdersCount = filteredOrders.filter(o => o.orderStatus === 'Delivered').length;

  // Agency Specific Aggregations
  const defaultAgencyOptions = [
    'Dizozet Store (Direct)',
    'Apex Media Agency',
    'Viral Vision Studio',
    'Creator Pulse Agency'
  ];

  const allKnownAgencies = useMemo(() => {
    const set = new Set(defaultAgencyOptions);
    orders.forEach(o => {
      if (o.agency && o.agency.trim()) set.add(o.agency.trim());
    });
    return Array.from(set);
  }, [orders]);

  const agencyOrdersList = useMemo(() => {
    return orders.filter(o => o.agency && o.agency !== 'Dizozet Store (Direct)');
  }, [orders]);

  const agencyTotalRevenue = agencyOrdersList.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const agencyTotalCost = agencyOrdersList.reduce((sum, o) => {
    const c = Number(o.cost) || (o.items || []).reduce((subC, it) => subC + (Number(it.cost) || 0), 0) || 0;
    return sum + c;
  }, 0);
  const agencyTotalProfit = agencyTotalRevenue - agencyTotalCost;

  // Agency Breakdown Matrix
  const agencyPerformance = useMemo(() => {
    const map = {};
    filteredOrders.forEach(o => {
      const agName = o.agency || 'Dizozet Store (Direct)';
      if (!map[agName]) {
        map[agName] = {
          name: agName,
          revenue: 0,
          cost: 0,
          profit: 0,
          ordersCount: 0,
          productsSold: {}
        };
      }
      const rev = Number(o.total) || 0;
      const cst = Number(o.cost) || (o.items || []).reduce((subC, it) => subC + (Number(it.cost) || 0), 0) || 0;
      const pft = rev - cst;
      map[agName].revenue += rev;
      map[agName].cost += cst;
      map[agName].profit += pft;
      map[agName].ordersCount += 1;
      (o.items || []).forEach(it => {
        const pTitle = it.title || 'Product';
        map[agName].productsSold[pTitle] = (map[agName].productsSold[pTitle] || 0) + (it.quantity || 1);
      });
    });
    return Object.values(map).sort((a, b) => b.revenue - a.revenue);
  }, [filteredOrders]);

  const subscriptionsRevenue = filteredOrders.reduce((sum, o) => {
    const subItems = (o.items || []).filter(i => i.type === 'subscription');
    return sum + subItems.reduce((s, it) => s + (it.price * (it.quantity || 1)), 0);
  }, 0);

  const reelsRevenue = filteredOrders.reduce((sum, o) => {
    const reelItems = (o.items || []).filter(i => i.type === 'reels-bundle');
    return sum + reelItems.reduce((s, it) => s + (it.price * (it.quantity || 1)), 0);
  }, 0);

  const digitalRevenue = filteredOrders.reduce((sum, o) => {
    const digiItems = (o.items || []).filter(i => i.type === 'digital-product' || !i.type);
    return sum + digiItems.reduce((s, it) => s + (it.price * (it.quantity || 1)), 0);
  }, 0);

  const activePeriodRevenue = selectedMonthFilter === 'all'
    ? totalSalesRevenue
    : (activeMonthView ? activeMonthView.totalRevenue : 0);

  const activePeriodOrders = selectedMonthFilter === 'all'
    ? orders.length
    : (activeMonthView ? activeMonthView.ordersCount : 0);

  const activePeriodUnits = activeMonthProductsList.reduce((sum, p) => sum + (p.unitsSold || 0), 0);
  const topProductThisPeriod = activeMonthProductsList.length > 0 ? activeMonthProductsList[0] : null;

  // Export Sales Report CSV (With Agency, Cost & Profit)
  const handleExportSalesCSV = () => {
    const headers = ['Order ID', 'Date', 'Agency / Channel', 'Customer Name', 'Phone', 'Email', 'City', 'Product Sold', 'Selling Price (Total)', 'Cost Incurred', 'Net Profit', 'Payment Method', 'Payment Status', 'Order Status', 'Notes', 'Transaction ID'];
    const rows = filteredOrders.map(o => {
      const orderCost = Number(o.cost) || (o.items || []).reduce((subC, it) => subC + (Number(it.cost) || 0), 0) || 0;
      const orderTotal = Number(o.total) || 0;
      const orderProfit = orderTotal - orderCost;
      return [
        `"${o.orderId}"`,
        `"${new Date(o.date).toLocaleString()}"`,
        `"${(o.agency || 'Dizozet Store (Direct)').replace(/"/g, '""')}"`,
        `"${(o.customer?.name || '').replace(/"/g, '""')}"`,
        `"${(o.customer?.phone || '').replace(/"/g, '""')}"`,
        `"${(o.customer?.email || '').replace(/"/g, '""')}"`,
        `"${(o.customer?.city || '').replace(/"/g, '""')}"`,
        `"${(o.items || []).map(i => i.title).join(' | ').replace(/"/g, '""')}"`,
        orderTotal,
        orderCost,
        orderProfit,
        `"${(o.paymentMethod || 'UPI').replace(/"/g, '""')}"`,
        `"${(o.paymentStatus || 'Paid').replace(/"/g, '""')}"`,
        `"${(o.orderStatus || 'Delivered').replace(/"/g, '""')}"`,
        `"${(o.notes || '').replace(/"/g, '""')}"`,
        `"${(o.transactionId || '').replace(/"/g, '""')}"`
      ];
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Dizozet_Agency_Sales_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification('Complete Sales CSV Report generated with Agency, Cost & Profit!');
  };

  // Full Store JSON Backup
  const handleDownloadBackup = () => {
    const jsonStr = exportStoreBackup();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Dizozet_Store_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showNotification('Complete store backup JSON downloaded!');
  };

  const handleUploadBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const res = importStoreBackup(event.target.result);
      if (res.success) {
        showNotification('Store restored successfully from backup!');
      } else {
        alert(res.message);
      }
    };
    reader.readAsText(file);
  };

  // Change Password
  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwdError('');
    if (pwdForm.newPwd !== pwdForm.confirm) {
      setPwdError('New password and confirm password do not match.');
      return;
    }
    const res = await changeAdminPassword(pwdForm.current, pwdForm.newPwd);
    if (!res.success) {
      setPwdError(res.message);
    } else {
      setPwdForm({ current: '', newPwd: '', confirm: '' });
      showNotification('Admin master password updated successfully across all devices!');
    }
  };

  // Product Add / Edit
  const handleOpenAddProduct = (type) => {
    setProductModalType(type);
    setProductForm({
      title: '',
      category: type === 'subscription' ? 'AI & Productivity' : type === 'reels-bundle' ? 'Trending Reels' : 'E-books & Guides',
      badge: 'Popular',
      rating: 5.0,
      reviewCount: 120,
      thumbnail: type === 'reels-bundle' 
        ? 'https://media-cdn.cosmofeed.com/chat/Neon-4000--Cartoon-Video-Bundle-2026-10-10-03-03-49.png?w=1200&q=75'
        : 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      shortDescription: '',
      description: '',
      plans: [
        { id: 'p-1', name: '1 Year Plan', price: 999, regularPrice: 1999, duration: '365 Days', isPopular: true },
        { id: 'p-2', name: '6 Months Plan', price: 599, regularPrice: 1199, duration: '180 Days', isPopular: false }
      ],
      features: [
        'Official Account & Replacement Guarantee',
        'Direct WhatsApp Activation: 7895768118'
      ],
      reelCount: 1000,
      personalPrice: 99,
      resellerPrice: 199,
      googleDriveLink: 'https://drive.google.com',
      backupDriveLink: '',
      bonusAudioLink: '',
      canvaTemplatesLink: '',
      fileSize: '45 GB+',
      resolution: '4K Ultra HD (9:16)',
      videoFormat: 'MP4 (No Watermark)',
      bonusFeatures: [
        '100% Watermark Free (Direct Post)',
        'Trending Audio & Beats Synced',
        'Viral Hooks & Captions Bank PDF',
        'Full Resell Rights (MRR License)',
        'Lifetime Cloud Access & Auto Updates'
      ],
      price: 99,
      regularPrice: 499,
      format: 'MP4 / 1080P Full HD (9:16)',
      downloadUrl: 'https://drive.google.com'
    });
    setIsAddProductModalOpen(true);
  };

  const handleSaveAddProduct = (e) => {
    e.preventDefault();
    const id = `${productModalType === 'subscription' ? 'sub' : productModalType === 'reels-bundle' ? 'rb' : 'digi'}-${Date.now()}`;
    const slug = productForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const newProd = {
      ...productForm,
      id,
      slug,
      type: productModalType,
      rating: Number(productForm.rating) || 5.0,
      reviewCount: Number(productForm.reviewCount) || 10,
      reelCount: Number(productForm.reelCount) || 1000,
      personalPrice: Number(productForm.personalPrice) || 99,
      resellerPrice: Number(productForm.resellerPrice) || 199,
      price: Number(productForm.price) || 99,
      regularPrice: Number(productForm.regularPrice) || 499
    };

    addProduct(productModalType, newProd);
    showNotification(`New ${productModalType} published to store!`);
    setIsAddProductModalOpen(false);
  };

  const handleSaveEditProduct = (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    const { type, data } = editingProduct;
    updateProduct(type, data.id, {
      ...data,
      rating: Number(data.rating) || 5.0,
      reviewCount: Number(data.reviewCount) || 10,
      reelCount: Number(data.reelCount) || 1000,
      personalPrice: Number(data.personalPrice) || Number(data.price) || 99,
      resellerPrice: Number(data.resellerPrice) || 199,
      price: Number(data.personalPrice) || Number(data.price) || 99,
      regularPrice: Number(data.regularPrice) || 499
    });
    showNotification('Product details saved successfully!');
    setEditingProduct(null);
  };

  const handleDeleteProduct = (type, id, title) => {
    if (window.confirm(`Delete "${title}" from your store?`)) {
      deleteProduct(type, id);
      showNotification('Product deleted.');
    }
  };

  // Review Handlers
  const handleSaveAddReview = (e) => {
    e.preventDefault();
    addReview(reviewForm);
    showNotification('Customer review published to homepage!');
    setIsAddReviewModalOpen(false);
    setReviewForm({
      name: '',
      handle: '@creator',
      followers: '100K Followers',
      role: 'Content Creator, Delhi',
      metric: '+50K Followers in 30 Days',
      rating: 5,
      title: 'Top quality and instant delivery!',
      comment: '',
      purchasedItem: '222K+ Viral Reels Bundle Mega Pack',
      verified: true
    });
  };

  const handleSaveEditReview = (e) => {
    e.preventDefault();
    if (!editingReview) return;
    updateReview(editingReview.id, editingReview);
    showNotification('Customer review updated!');
    setEditingReview(null);
  };

  // Coupon Handlers
  const handleSaveAddCoupon = (e) => {
    e.preventDefault();
    if (!couponForm.code.trim()) return;
    addCoupon({
      ...couponForm,
      discountPercent: Number(couponForm.discountPercent) || 10,
      minAmount: Number(couponForm.minAmount) || 0
    });
    showNotification(`Coupon ${couponForm.code.toUpperCase()} activated!`);
    setIsAddCouponModalOpen(false);
    setCouponForm({
      code: '',
      discountPercent: 50,
      minAmount: 99,
      description: 'Special Flash Discount',
      isActive: true
    });
  };

  const handleSaveEditCoupon = (e) => {
    e.preventDefault();
    if (!editingCoupon) return;
    updateCoupon(editingCoupon.id, editingCoupon);
    showNotification('Coupon updated successfully!');
    setEditingCoupon(null);
  };

  // Save Settings & Appearance
  const handleSaveAllSettings = (e) => {
    e?.preventDefault();
    const cleanBotToken = settingsForm.telegramBotToken ? settingsForm.telegramBotToken.trim() : (storeConfig.telegramBotToken || '');
    const cleanChatId = settingsForm.telegramChatId ? String(settingsForm.telegramChatId).trim() : (storeConfig.telegramChatId || '');
    const currentAdminPass = (adminPassword || storeConfig.adminPass || 'dizozet2448').trim();
    const updated = {
      ...storeConfig,
      ...settingsForm,
      telegramBotToken: cleanBotToken,
      telegramChatId: cleanChatId,
      ...appearanceForm,
      announcementText: bannerForm.announcementText,
      isBannerActive: bannerForm.isBannerActive,
      bannerBg: bannerForm.bannerBg,
      bannerTextCol: bannerForm.bannerTextCol,
      adminPass: currentAdminPass
    };
    if (cleanBotToken) localStorage.setItem('digivault_telegram_bot_token', cleanBotToken);
    if (cleanChatId) localStorage.setItem('digivault_telegram_chat_id', cleanChatId);
    setStoreConfig(updated);
    syncSettingsToFirestore(updated);
    showNotification('Store branding, settings & banner saved successfully!');
  };

  // Manual Order Save (with Agency, Cost & Profit)
  const handleSaveManualOrder = (e) => {
    e.preventDefault();
    if (!manualOrderForm.itemTitle.trim()) {
      alert('Please select or enter the product bought.');
      return;
    }

    const saleDate = manualOrderForm.orderDate ? new Date(manualOrderForm.orderDate).toISOString() : new Date().toISOString();
    const orderTotal = Number(manualOrderForm.itemPrice) || 0;
    const orderCost = Number(manualOrderForm.itemCost) || 0;
    const orderProfit = orderTotal - orderCost;
    const agencyName = (manualOrderForm.agency || '').trim() || 'Dizozet Store (Direct)';

    const newOrd = {
      orderId: 'ORD-' + Math.floor(10000 + Math.random() * 90000),
      date: saleDate,
      agency: agencyName,
      cost: orderCost,
      profit: orderProfit,
      notes: manualOrderForm.notes || '',
      customer: {
        name: manualOrderForm.customerName || 'Customer',
        email: manualOrderForm.customerEmail || 'customer@gmail.com',
        phone: manualOrderForm.customerPhone || '+91 78957 68118',
        city: manualOrderForm.customerCity || 'India'
      },
      items: [
        {
          id: manualOrderForm.selectedProductId || `item-${Date.now()}`,
          productId: manualOrderForm.selectedProductId || '',
          title: manualOrderForm.itemTitle || '222K+ Viral Reels Bundle Pack',
          type: manualOrderForm.itemType || 'reels-bundle',
          price: orderTotal,
          cost: orderCost,
          profit: orderProfit,
          quantity: 1,
          thumbnail: manualOrderForm.thumbnail || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
          googleDriveLink: manualOrderForm.googleDriveLink || 'https://drive.google.com',
          deliveryInfo: 'Instant Google Drive Delivery'
        }
      ],
      subtotal: orderTotal,
      discount: 0,
      total: orderTotal,
      paymentMethod: manualOrderForm.paymentMethod || 'UPI / WhatsApp Pay',
      paymentStatus: manualOrderForm.paymentStatus || 'Paid',
      orderStatus: manualOrderForm.orderStatus || 'Delivered',
      transactionId: 'MANUAL-' + Date.now().toString(36).toUpperCase()
    };

    addManualOrder(newOrd);
    showNotification(`Sale recorded for ${agencyName} (₹${orderTotal})! Net Profit: ₹${orderProfit}`);
    setIsManualOrderModalOpen(false);
    setIsProductPickerOpen(false);
  };

  // Helper classes for dark vs light
  const isDark = theme === 'dark';
  const bgMain = isDark ? 'bg-[#080d1a] text-slate-100' : 'bg-slate-50 text-slate-900';
  const bgCard = isDark ? 'bg-[#111827] border-slate-800/80 text-slate-200' : 'bg-white border-slate-200 text-slate-800';
  const bgSidebar = isDark ? 'bg-[#0b1020] border-slate-800/80' : 'bg-white border-slate-200';
  const bgTopbar = isDark ? 'bg-[#0b1020]/95 border-slate-800/80' : 'bg-white/95 border-slate-200';
  const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';
  const inputBg = isDark ? 'bg-[#080d1a] border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900';
  const hoverRow = isDark ? 'hover:bg-slate-800/40' : 'hover:bg-slate-50';

  // ====================================================
  // 1. RENDER: LOGIN GATE SCREEN IF NOT AUTHENTICATED
  // ====================================================
  if (!isAdminAuthenticated) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 ${isDark ? 'bg-[#080d1a]' : 'bg-slate-100'}`}>
        <div className={`w-full max-w-md rounded-3xl border p-8 sm:p-10 shadow-2xl space-y-6 ${bgCard}`}>
          
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
              Dizozet Admin OS Pro v4.0
            </span>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-700/50 hover:bg-slate-700/30 transition-all text-slate-400 hover:text-white"
              title="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
          </div>

          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-[#0f172a] text-amber-400 rounded-2xl mx-auto flex items-center justify-center shadow-lg border border-slate-800">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-black tracking-tight">
              Dizozet Command Center
            </h1>
            <p className={`text-xs ${textMuted}`}>
              Isolated secure master dashboard. Enter master password to access full store control.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold uppercase mb-1.5">
                Master Admin Password
              </label>
              <div className="relative">
                <input
                  type={showLoginPassword ? 'text' : 'password'}
                  value={loginPasswordInput}
                  onChange={(e) => setLoginPasswordInput(e.target.value)}
                  placeholder="Enter master admin password"
                  required
                  autoFocus
                  className={`w-full pl-4 pr-11 py-3 text-sm rounded-2xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-white"
                >
                  {showLoginPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold rounded-xl flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-slate-950 font-black text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <Key className="w-4 h-4" />
              <span>Unlock Admin Dashboard</span>
            </button>
          </form>

        </div>
      </div>
    );
  }

  // ====================================================
  // 2. RENDER: WORKSPACE PORTAL SELECTOR (DIZOZET vs DIZO PULSE)
  // Appears immediately after entering the master password
  // ====================================================
  if (!selectedPortal) {
    return (
      <div className={`min-h-screen flex flex-col justify-between p-4 sm:p-8 ${isDark ? 'bg-[#080d1a] text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
        
        {/* Top bar */}
        <div className="max-w-5xl w-full mx-auto flex items-center justify-between py-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-black tracking-wider uppercase text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Master Admin Gateway • Pro v4.0
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-xl border transition-all ${
                isDark ? 'border-slate-800 bg-slate-900 text-amber-400 hover:bg-slate-800' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
              title="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={handleAdminLogout}
              className="px-3 py-2 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              title="Lock Session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Center Card Selection Area */}
        <div className="max-w-4xl w-full mx-auto my-auto py-8 space-y-8">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-amber-500/10 border border-teal-500/20 text-teal-400 text-xs font-black uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Authentication Verified</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Select Workspace Portal
            </h1>
            <p className={`text-sm max-w-lg mx-auto ${textMuted}`}>
              Kis brand ka administration panel open karna chahte hain? Click to enter your portal:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* PORTAL 1: DIZOZET */}
            <div 
              onClick={() => selectPortal('dizozet')}
              className={`group relative rounded-3xl border p-7 sm:p-8 transition-all duration-300 hover:scale-[1.02] cursor-pointer flex flex-col justify-between ${
                isDark 
                  ? 'bg-gradient-to-b from-slate-900/90 to-slate-950 border-amber-500/30 hover:border-amber-400 hover:shadow-2xl hover:shadow-amber-500/10' 
                  : 'bg-white border-amber-300 hover:border-amber-500 hover:shadow-xl shadow-slate-200'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-7 h-7 fill-slate-950" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Live Storefront
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black tracking-tight flex items-center gap-2">
                    Dizozet
                    <span className="text-xs px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold">
                      Active
                    </span>
                  </h3>
                  <p className={`text-xs mt-1.5 ${textMuted}`}>
                    India's #1 Reels Bundles & Digital Products Storefront.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-800/60">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>165+ Reels Bundles & Mega Passes</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Live Orders Dispatch & WhatsApp Delivery</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Multi-Agency Sales & Profit Ledger</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>Live Total Sales: ₹{totalSalesRevenue.toLocaleString('en-IN')} ({orders.length} orders)</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 group-hover:gap-3 transition-all cursor-pointer"
                >
                  <span>Enter Dizozet Admin</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PORTAL 2: DIZO PULSE */}
            <div 
              onClick={() => selectPortal('dizopulse')}
              className={`group relative rounded-3xl border p-7 sm:p-8 transition-all duration-300 hover:scale-[1.02] cursor-pointer flex flex-col justify-between ${
                isDark 
                  ? 'bg-gradient-to-b from-slate-900/90 to-slate-950 border-cyan-500/30 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/10' 
                  : 'bg-white border-cyan-300 hover:border-cyan-500 hover:shadow-xl shadow-slate-200'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center font-black shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform">
                    <Layers className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-cyan-400" />
                    In Development
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-black tracking-tight flex items-center gap-2">
                    Dizo Pulse
                    <span className="text-xs px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-bold">
                      Standby
                    </span>
                  </h3>
                  <p className={`text-xs mt-1.5 ${textMuted}`}>
                    Creative Media, Agency Services & Premium Brand Hub.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-800/60">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <Activity className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Website Development in Progress</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <Activity className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Clean Standby Admin Shell Staged</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <Activity className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Unified Multi-Store Analytics Ready</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <Activity className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Instant Linking Upon Website Launch</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 group-hover:gap-3 transition-all cursor-pointer"
                >
                  <span>Open Dizo Pulse Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          <div className="text-center pt-2">
            <p className={`text-xs ${textMuted}`}>
              💡 Tip: Aap admin panel ke andar se bhi dono brands ke beech ek click me switch kar sakte hain.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="max-w-5xl w-full mx-auto text-center py-4 border-t border-slate-800/40 text-[11px] text-slate-500">
          <span>Dizozet Multi-Brand OS • Isolated Admin Hub</span>
        </div>

      </div>
    );
  }

  // ====================================================
  // 3. RENDER: DIZO PULSE STANDALONE WORKSPACE (STANDBY)
  // ====================================================
  if (selectedPortal === 'dizopulse') {
    return (
      <div className={`min-h-screen flex flex-col ${bgMain} ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        
        {/* TOP NAVIGATION BAR */}
        <header className={`sticky top-0 z-40 px-4 sm:px-8 py-3.5 border-b backdrop-blur-md flex items-center justify-between gap-4 ${bgHeader} border-slate-800/60`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center font-black shadow-md shadow-cyan-500/20">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-base tracking-tight leading-none text-white">
                  Dizo Pulse
                </h1>
                <span className="text-[10px] font-black uppercase text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">
                  Standby Hub
                </span>
              </div>
              <span className="text-[10px] font-semibold text-slate-400">
                Admin OS • Brand Hub 02
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Direct Switch to Dizozet */}
            <button
              onClick={() => selectPortal('dizozet')}
              className="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs transition-all flex items-center gap-1.5 shadow-md shadow-orange-500/20 cursor-pointer active:scale-95"
              title="Switch to live Dizozet Store Admin"
            >
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              <span className="hidden sm:inline">Switch to</span>
              <span>Dizozet Admin</span>
            </button>

            {/* Back to Portal Selector */}
            <button
              onClick={() => selectPortal(null)}
              className={`p-1.5 sm:px-3 sm:py-2 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                isDark ? 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800' : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title="Change Brand Workspace"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              <span className="hidden md:inline">Change Brand</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer ${
                isDark ? 'border-slate-800 bg-slate-900 text-amber-400 hover:bg-slate-800' : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title="Switch Theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Lock / Logout */}
            <button
              onClick={handleAdminLogout}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
              title="Lock Admin Session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </header>

        {/* WORKSPACE BODY */}
        <main className="max-w-6xl w-full mx-auto p-4 sm:p-8 space-y-6 flex-1">
          
          {/* Hero Banner Announcement */}
          <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-[#071328] to-slate-950 p-6 sm:p-8 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  Website In Development
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700/60">
                  Brand 02: Dizo Pulse
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Dizo Pulse Workspace Standby Hub
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                Dizo Pulse ki website abhi development me hai. Website ready ho jaane ke baad Dizo Pulse ke live orders, products catalog, payment webhooks aur digital asset delivery isi admin workspace me connect kar diye jayenge. Tab aap Dizozet aur Dizo Pulse dono ko ek hi login se control kar sakenge.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => selectPortal('dizozet')}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-orange-500/20 transition-all cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-4 h-4 fill-slate-950" />
                  <span>Open Active Dizozet Admin Panel</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => selectPortal(null)}
                  className="px-4 py-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-slate-200 font-bold text-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>Brand Selector Screen</span>
                </button>
              </div>
            </div>
          </div>

          {/* STANDBY METRICS GRID (EMPTY STATE) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className={`p-5 rounded-2xl border ${bgCard} space-y-2`}>
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-bold uppercase tracking-wider">Gross Sales</span>
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-white">₹0.00</div>
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3 text-cyan-400" /> Standby • Awaiting launch
              </p>
            </div>

            <div className={`p-5 rounded-2xl border ${bgCard} space-y-2`}>
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-bold uppercase tracking-wider">Total Orders</span>
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                  <ShoppingCart className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-white">0</div>
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3 text-blue-400" /> Orders count zero
              </p>
            </div>

            <div className={`p-5 rounded-2xl border ${bgCard} space-y-2`}>
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-bold uppercase tracking-wider">Active Products</span>
                <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                  <Film className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-black text-white">0 Bundles</div>
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <Clock className="w-3 h-3 text-purple-400" /> Catalog ready for upload
              </p>
            </div>

            <div className={`p-5 rounded-2xl border ${bgCard} space-y-2`}>
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-bold uppercase tracking-wider">Website Integration</span>
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                  <Activity className="w-4 h-4" />
                </div>
              </div>
              <div className="text-lg font-black text-amber-400 flex items-center gap-1.5">
                <span>In Progress</span>
              </div>
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <Server className="w-3 h-3 text-amber-400" /> Multi-store ready
              </p>
            </div>

          </div>

          {/* TWO COLUMN LOWER CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column (2 Cols): Website Launch & Integration Checklist */}
            <div className={`lg:col-span-2 p-6 rounded-3xl border ${bgCard} space-y-5`}>
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-4">
                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-400" />
                    Dizo Pulse Launch & Integration Roadmap
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Website taiyar hone ke baad kaise sync hoga:
                  </p>
                </div>
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-slate-800 text-cyan-400 border border-slate-700">
                  3-Step Plan
                </span>
              </div>

              <div className="space-y-4">
                
                {/* Step 1 */}
                <div className="p-4 rounded-2xl border border-slate-800/80 bg-slate-900/40 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-black shrink-0 border border-cyan-500/30 text-xs">
                    01
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-black text-white">Dizo Pulse Website Development</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        In Progress
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Dizo Pulse ki new website build hone par uska domain aur UI live ho jayega.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="p-4 rounded-2xl border border-slate-800/80 bg-slate-900/40 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-black shrink-0 border border-blue-500/30 text-xs">
                    02
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-black text-white">Payment & Automated Delivery Gateway</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                        Pending Website
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Cashfree / Razorpay / UPI webhooks connect honge jisse orders automatically is panel me aane lagen.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="p-4 rounded-2xl border border-slate-800/80 bg-slate-900/40 flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-black shrink-0 border border-purple-500/30 text-xs">
                    03
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-black text-white">Unified Multi-Brand Dashboard Sync</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Architecture Ready
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Dono websites ka total revenue, profit margin, product catalog aur orders isi single admin panel me ek saath chalenge.
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Column (1 Col): Launch Notes / Scratchpad */}
            <div className={`p-6 rounded-3xl border ${bgCard} space-y-4 flex flex-col justify-between`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Edit3 className="w-3.5 h-3.5 text-cyan-400" />
                    Dizo Pulse Launch Notes
                  </h3>
                  <span className="text-[10px] text-slate-500 font-bold">Auto-Saved</span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Dizo Pulse website se related ideas ya requirements yanha likh kar rakh sakte hain:
                </p>
                <textarea
                  value={dizoPulseNotes}
                  onChange={(e) => {
                    setDizoPulseNotes(e.target.value);
                    try {
                      localStorage.setItem('dizo_pulse_scratch_notes', e.target.value);
                    } catch {}
                  }}
                  rows={7}
                  placeholder="e.g. Dizo Pulse launch date, products to include, pricing plan, website requirements..."
                  className={`w-full p-3 rounded-2xl border text-xs font-mono resize-none focus:outline-none focus:border-cyan-500 ${inputBg}`}
                />
              </div>

              <div className="pt-2">
                <button
                  onClick={() => selectPortal('dizozet')}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md shadow-orange-500/20 transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                  <span>Go to Dizozet Admin</span>
                </button>
              </div>
            </div>

          </div>

        </main>

        {/* FOOTER */}
        <footer className={`px-4 sm:px-8 py-4 border-t text-center text-xs text-slate-500 ${bgCard} border-slate-800/60`}>
          <span>Dizo Pulse Standby OS • Isolated Multi-Store Hub</span>
        </footer>

      </div>
    );
  }

  // ====================================================
  // 4. RENDER: STANDALONE PRO ADMIN DASHBOARD (DIZOZET)
  // ====================================================
  const navTabs = [
    { id: 'overview', label: 'Analytics & KPIs', icon: LayoutDashboard },
    { id: 'orders', label: `Orders & Dispatch (${orders.length})`, icon: ShoppingCart },
    { id: 'agencies', label: `Agency Sales (${agencyOrdersList.length})`, icon: Briefcase },
    { id: 'reels', label: `Reels Bundles (${reelsBundles.length})`, icon: Film },
    { id: 'digital', label: `Digital Products (${digitalProducts.length})`, icon: Download },
    { id: 'plans', label: 'All-in-One Mega Pass', icon: Sparkles },
    { id: 'previews', label: `Video Previews (${previewVideos?.length || 0})`, icon: Video },
    { id: 'reviews', label: `Reviews & Ratings (${reviews.length})`, icon: Star },
    { id: 'coupons', label: `Coupons & Offers (${coupons.length})`, icon: Tag },
    { id: 'banner', label: 'Flash Sale Banner', icon: Zap },
    { id: 'appearance', label: 'Store Branding & Colors', icon: Palette },
    { id: 'settings', label: 'Gateways & WhatsApp', icon: Settings },
    { id: 'diagnostics', label: 'Website Health & SEO', icon: Activity },
    { id: 'security', label: 'Security & Backup', icon: Key },
  ];

  const effectiveTab = (activeTab === 'subscriptions' || !navTabs.some(t => t.id === activeTab)) ? 'overview' : activeTab;

  return (
    <div className={`min-h-screen flex ${bgMain}`}>
      
      {/* Toast Alert */}
      {successToast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-fadeIn">
          <Check className="w-4 h-4" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* ==================================================== */}
      {/* LEFT SIDEBAR NAVIGATION                              */}
      {/* ==================================================== */}
      <aside className={`fixed lg:sticky top-0 h-screen w-72 z-50 flex flex-col justify-between border-r transition-transform duration-200 ${bgSidebar} ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        
        {/* Brand & Version */}
        <div className="p-6 border-b border-slate-800/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 flex items-center justify-center font-black shadow-md shadow-orange-500/20">
                <Sparkles className="w-5 h-5 fill-slate-950" />
              </div>
              <div>
                <h2 className="font-black text-base tracking-tight leading-none text-white">
                  Dizozet
                </h2>
                <span className="text-[10px] font-black uppercase text-amber-400 tracking-wider">
                  Admin OS • Pro v4.0
                </span>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Multi-Brand Switcher in Sidebar */}
        <div className="px-4 py-3 border-b border-slate-800/40">
          <div className="p-2.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-2 shadow-inner">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <div className="truncate">
                <p className="text-xs font-black text-white truncate">Dizozet Store</p>
                <p className="text-[9px] text-amber-400 font-bold uppercase tracking-wider">Active Workspace</p>
              </div>
            </div>
            <button
              onClick={() => selectPortal('dizopulse')}
              className="text-[10px] font-extrabold px-2.5 py-1 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all shrink-0 flex items-center gap-1 cursor-pointer"
              title="Switch to Dizo Pulse Workspace"
            >
              <span>⇄ Dizo Pulse</span>
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1.5 no-scrollbar">
          <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 px-3 py-1">
            Store Management
          </div>

          {navTabs.map((t) => {
            const Icon = t.icon;
            const isActive = effectiveTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setActiveTab(t.id);
                  setSearchTerm('');
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-500/20 to-emerald-500/10 text-teal-400 border border-teal-500/30 shadow-sm'
                    : isDark ? 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-teal-400' : 'text-slate-400'}`} />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer: Theme & Session */}
        <div className="p-4 border-t border-slate-800/60 space-y-2">
          
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-800/30 border border-slate-700/30 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-bold text-slate-300">Live Status</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-400 uppercase">Online</span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={toggleTheme}
              className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                isDark ? 'border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-slate-300' : 'border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-800'
              }`}
              title="Toggle Dark / Brightness Mode"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Bright Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-700" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <button
              onClick={handleAdminLogout}
              className="p-2 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all"
              title="Lock Admin Session"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>

      </aside>

      {/* ==================================================== */}
      {/* MAIN ADMIN WORKSPACE                                 */}
      {/* ==================================================== */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* Top Navbar */}
        <header className={`sticky top-0 z-30 h-16 border-b px-2.5 sm:px-6 flex items-center justify-between backdrop-blur-md gap-2 sm:gap-3 ${bgTopbar}`}>
          
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white shrink-0 bg-slate-800/40 border border-slate-700/60 transition-colors"
              aria-label="Toggle navigation menu"
            >
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="flex items-center gap-1 text-xs font-black truncate">
              <span className="text-white whitespace-nowrap">Dizozet</span>
              <span className={textMuted}>/</span>
              <span className="text-amber-400 capitalize whitespace-nowrap truncate max-w-[110px] sm:max-w-none">{effectiveTab}</span>
            </div>
          </div>

          {/* Quick Header Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            
            {/* Live Store Status Pill */}
            <div className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-bold text-emerald-400 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>dizozet.shop</span>
            </div>

            {/* Cloud Sync (Desktop) */}
            <button
              onClick={handleSyncWithCloud}
              disabled={syncingCloud}
              className="hidden md:inline-flex px-2.5 py-1.5 rounded-xl border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 text-xs font-bold transition-all items-center gap-1.5 shadow-sm shrink-0"
              title="Fetch latest settings & orders from Cloud"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncingCloud ? 'animate-spin' : ''}`} />
              <span className="hidden xl:inline">Sync</span>
            </button>

            {/* Diagnostics shortcut (Desktop) */}
            <button
              onClick={() => setActiveTab('diagnostics')}
              className={`hidden md:inline-flex px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all items-center gap-1.5 shadow-sm shrink-0 ${
                effectiveTab === 'diagnostics'
                  ? 'bg-purple-500 text-white border-purple-500'
                  : 'border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400'
              }`}
              title="Open Full Website Diagnostics & Health"
            >
              <Activity className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Health</span>
            </button>

            {/* Live Store link */}
            <a
              href="https://www.dizozet.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 sm:px-2.5 py-1.5 rounded-xl border border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 text-xs font-bold transition-all flex items-center gap-1 shadow-sm shrink-0"
              title="Open Live Store"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Store</span>
            </a>

            {/* CSV Sales Export (Desktop) */}
            <button
              onClick={handleExportSalesCSV}
              className="hidden lg:inline-flex px-2.5 py-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold transition-all items-center gap-1.5 shadow-sm shrink-0"
              title="Download Sales Report CSV"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">CSV</span>
            </button>

            {/* Mobile More Tools Menu Button (Only on mobile < md) */}
            <div className="relative md:hidden">
              <button
                type="button"
                onClick={() => setMobileHeaderMenuOpen(!mobileHeaderMenuOpen)}
                className={`p-1.5 sm:p-2 rounded-xl border transition-all shrink-0 flex items-center justify-center ${
                  mobileHeaderMenuOpen 
                    ? 'border-teal-500 bg-teal-500/20 text-teal-300' 
                    : isDark ? 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800' : 'border-slate-200 bg-slate-100 text-slate-700'
                }`}
                title="Quick Tools Menu"
              >
                <Sliders className="w-3.5 h-3.5 text-teal-400" />
              </button>

              {mobileHeaderMenuOpen && (
                <>
                  <div 
                    onClick={() => setMobileHeaderMenuOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs"
                  />
                  <div 
                    className={`absolute right-0 top-11 z-50 w-56 p-2 rounded-2xl border shadow-2xl space-y-1 animate-fadeIn text-xs font-bold ${bgCard} border-slate-700`}
                  >
                    <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-800">
                      Quick Admin Tools
                    </div>
                    <button
                      onClick={() => { handleSyncWithCloud(); setMobileHeaderMenuOpen(false); }}
                      className="w-full px-3 py-2 rounded-xl text-left hover:bg-slate-800/80 flex items-center gap-2 text-sky-400"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${syncingCloud ? 'animate-spin' : ''}`} />
                      <span>Sync Cloud Firestore</span>
                    </button>
                    <button
                      onClick={() => { setActiveTab('diagnostics'); setMobileHeaderMenuOpen(false); }}
                      className="w-full px-3 py-2 rounded-xl text-left hover:bg-slate-800/80 flex items-center gap-2 text-purple-400"
                    >
                      <Activity className="w-3.5 h-3.5" />
                      <span>Diagnostics & SEO</span>
                    </button>
                    <button
                      onClick={() => { handleExportSalesCSV(); setMobileHeaderMenuOpen(false); }}
                      className="w-full px-3 py-2 rounded-xl text-left hover:bg-slate-800/80 flex items-center gap-2 text-emerald-400"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      <span>Download Sales CSV</span>
                    </button>
                    <button
                      onClick={() => { handleDownloadBackup(); setMobileHeaderMenuOpen(false); }}
                      className="w-full px-3 py-2 rounded-xl text-left hover:bg-slate-800/80 flex items-center gap-2 text-slate-300"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Full Store JSON Backup</span>
                    </button>

                    <div className="border-t border-slate-700/60 my-1 pt-1">
                      <button
                        onClick={() => { selectPortal('dizopulse'); setMobileHeaderMenuOpen(false); }}
                        className="w-full px-3 py-2 rounded-xl text-left hover:bg-slate-800/80 flex items-center gap-2 text-cyan-400 font-bold"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>Switch to Dizo Pulse</span>
                      </button>
                      <button
                        onClick={() => { selectPortal(null); setMobileHeaderMenuOpen(false); }}
                        className="w-full px-3 py-2 rounded-xl text-left hover:bg-slate-800/80 flex items-center gap-2 text-slate-400 font-bold"
                      >
                        <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                        <span>Change Brand Workspace</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Multi-Brand Switcher (Header Pill) */}
            <div className={`hidden sm:flex items-center gap-1 p-1 rounded-xl border ${
              isDark ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-slate-100'
            }`}>
              <div className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 text-xs font-black flex items-center gap-1 border border-amber-500/30">
                <Sparkles className="w-3 h-3 fill-amber-400" />
                <span>Dizozet</span>
              </div>
              <button
                onClick={() => selectPortal('dizopulse')}
                className="px-2.5 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                title="Switch to Dizo Pulse Workspace"
              >
                <Layers className="w-3 h-3 text-cyan-400" />
                <span>Dizo Pulse</span>
                <span className="text-[9px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.2 rounded-full font-extrabold">New</span>
              </button>
              <button
                onClick={() => selectPortal(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-all cursor-pointer"
                title="Back to Brand Selector Screen"
              >
                <ArrowRight className="w-3 h-3 rotate-180" />
              </button>
            </div>

            {/* Brightness / Dark toggle */}
            <button
              onClick={toggleTheme}
              className={`p-1.5 sm:p-2 rounded-xl border transition-all shrink-0 ${
                isDark ? 'border-slate-800 bg-slate-900 text-amber-400 hover:bg-slate-800' : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title="Switch Dark / Light Theme"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            </button>

            {/* Backup JSON (Desktop) */}
            <button
              onClick={handleDownloadBackup}
              className={`hidden md:inline-flex p-2 rounded-xl border transition-all shrink-0 ${
                isDark ? 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800' : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title="Export Full Store JSON Backup"
            >
              <Download className="w-4 h-4" />
            </button>

            {/* Lock / Logout */}
            <button
              onClick={handleAdminLogout}
              className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-bold transition-all flex items-center gap-1 shrink-0"
              title="Lock Admin Session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>

          </div>

        </header>

        {/* Content Body */}
        <main className="p-4 sm:p-8 space-y-6 flex-1">
          
          {/* ==================================================== */}
          {/* 1. OVERVIEW & ANALYTICS TAB                          */}
          {/* ==================================================== */}
          {effectiveTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Header Banner */}
              <div className={`p-4 sm:p-7 rounded-3xl border shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${bgCard}`}>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-black uppercase text-teal-400 tracking-wider">
                      Executive Overview
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                    Welcome, Administrator
                  </h2>
                  <p className={`text-xs ${textMuted} mt-0.5`}>
                    Real-time sales performance, active catalog items, and immediate fulfillment controls.
                  </p>
                </div>

                <div className="w-full sm:w-auto grid grid-cols-2 sm:flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="px-3 sm:px-4 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <ShoppingCart className="w-4 h-4 shrink-0" />
                    <span className="truncate">View Orders ({orders.length})</span>
                  </button>
                  <button
                    onClick={() => handleOpenAddProduct('reels-bundle')}
                    className={`px-3 sm:px-4 py-2.5 rounded-xl border text-xs font-black transition-all flex items-center justify-center gap-1.5 ${
                      isDark ? 'border-slate-700 bg-slate-800 text-white' : 'border-slate-300 bg-slate-100 text-slate-800'
                    }`}
                  >
                    <Plus className="w-4 h-4 text-teal-400 shrink-0" />
                    <span className="truncate">+ Add Product</span>
                  </button>
                </div>
              </div>

              {/* Store Live Health & Status Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
                <div className={`p-2.5 sm:p-3.5 rounded-2xl border ${bgCard} flex items-center gap-2 sm:gap-2.5`}>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                    <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400">Store URL</div>
                    <div className="text-[11px] sm:text-xs font-black text-emerald-400 truncate">dizozet.shop</div>
                  </div>
                </div>

                <div className={`p-2.5 sm:p-3.5 rounded-2xl border ${bgCard} flex items-center gap-2 sm:gap-2.5`}>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center shrink-0">
                    <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400">Cashfree</div>
                    <div className="text-[11px] sm:text-xs font-black text-teal-400 truncate">Live Active</div>
                  </div>
                </div>

                <div className={`p-2.5 sm:p-3.5 rounded-2xl border ${bgCard} flex items-center gap-2.5`}>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400">Telegram Bot</div>
                    <div className="text-[11px] sm:text-xs font-black text-sky-400 truncate">@Dizozet_bot</div>
                  </div>
                </div>

                <div className={`p-2.5 sm:p-3.5 rounded-2xl border ${bgCard} flex items-center gap-2 sm:gap-2.5`}>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                    <Server className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400">Database</div>
                    <div className="text-[11px] sm:text-xs font-black text-amber-400 truncate">Firestore Sync</div>
                  </div>
                </div>

                <div className={`p-2.5 sm:p-3.5 rounded-2xl border ${bgCard} flex items-center gap-2 sm:gap-2.5`}>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
                    <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400">Search SEO</div>
                    <div className="text-[11px] sm:text-xs font-black text-purple-400 truncate">Google + Bing</div>
                  </div>
                </div>

                <div className={`p-2.5 sm:p-3.5 rounded-2xl border ${bgCard} flex items-center gap-2 sm:gap-2.5 cursor-pointer hover:border-amber-500/40 transition-all`} onClick={() => setActiveTab('diagnostics')}>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center shrink-0">
                    <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] sm:text-[10px] uppercase font-bold text-slate-400">Diagnostics</div>
                    <div className="text-[11px] sm:text-xs font-black text-orange-400 truncate">Run Check →</div>
                  </div>
                </div>
              </div>

              {/* 5 Main Combined KPI Cards (Unified Totals Across All Channels & Agencies) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                
                {/* 1. Total Sales (Combined Grand Total) */}
                <div className={`p-4 sm:p-5 rounded-3xl border shadow-sm space-y-1 ${bgCard} border-emerald-500/30`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                    <span className="text-emerald-400">Total Sales (Combined)</span>
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-400">
                    {storeConfig.currencySymbol}{totalSalesRevenue.toLocaleString()}
                  </div>
                  <p className={`text-[10px] sm:text-[11px] ${textMuted}`}>Dizozet + Partner Agencies</p>
                </div>

                {/* 2. Total Net Profit */}
                <div className={`p-4 sm:p-5 rounded-3xl border shadow-sm space-y-1 ${bgCard} border-cyan-500/30`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                    <span className="text-cyan-400">Net Profit (Munafa)</span>
                    <TrendingUp className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-cyan-400">
                    +{storeConfig.currencySymbol}{totalNetProfit.toLocaleString()}
                  </div>
                  <p className={`text-[10px] sm:text-[11px] ${textMuted}`}>{overallProfitMargin}% overall profit margin</p>
                </div>

                {/* 3. Total Cost Incurred */}
                <div className={`p-4 sm:p-5 rounded-3xl border shadow-sm space-y-1 ${bgCard} border-rose-500/30`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                    <span className="text-rose-400">Total Cost (Laagat)</span>
                    <Tag className="w-4 h-4 text-rose-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-rose-400">
                    {storeConfig.currencySymbol}{totalCostIncurred.toLocaleString()}
                  </div>
                  <p className={`text-[10px] sm:text-[11px] ${textMuted}`}>Ad spend & product expenses</p>
                </div>

                {/* 4. Total Orders */}
                <div className={`p-4 sm:p-5 rounded-3xl border shadow-sm space-y-1 ${bgCard}`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                    <span>Total Orders</span>
                    <ShoppingCart className="w-4 h-4 text-teal-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black">
                    {totalOrdersCount}
                  </div>
                  <p className={`text-[10px] sm:text-[11px] ${textMuted}`}>{deliveredOrdersCount} marked as Delivered</p>
                </div>

                {/* 5. Avg Ticket (AOV) */}
                <div className={`p-4 sm:p-5 rounded-3xl border shadow-sm space-y-1 ${bgCard}`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                    <span>Avg Ticket (AOV)</span>
                    <Layers className="w-4 h-4 text-purple-400" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-purple-400">
                    {storeConfig.currencySymbol}{avgOrderValue}
                  </div>
                  <p className={`text-[10px] sm:text-[11px] ${textMuted}`}>Average spend per transaction</p>
                </div>

              </div>

              {/* Monthly Revenue Target & Goal Tracker */}
              <div className={`p-4 sm:p-7 rounded-3xl border shadow-lg relative overflow-hidden transition-all ${bgCard} border-emerald-500/25`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30 shadow-inner">
                      <Target className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <h3 className="font-black text-xs sm:text-sm uppercase tracking-wide text-white">
                          Monthly Target & Pace
                        </h3>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-500/15 text-teal-400 border border-teal-500/30">
                          {currentMonthData.label}
                        </span>
                      </div>
                      <p className={`text-[11px] sm:text-xs ${textMuted} mt-0.5`}>
                        Track earnings goal, run rate, and daily sales pace.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsEditingTarget(!isEditingTarget)}
                    className="self-start sm:self-center px-3 py-1.5 rounded-xl border border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm shrink-0"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{isEditingTarget ? 'Cancel' : 'Edit Target'}</span>
                  </button>
                </div>

                {/* Inline Target Edit Form */}
                {isEditingTarget && (
                  <form onSubmit={handleSaveMonthlyTarget} className="mt-4 p-3.5 sm:p-4 rounded-2xl border border-teal-500/30 bg-teal-950/20 space-y-3 animate-fadeIn">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <label className="block text-xs font-black text-teal-400 uppercase tracking-wide">
                          Set Target Goal for {currentMonthData.label}
                        </label>
                        <p className={`text-[11px] ${textMuted}`}>Choose a preset or enter custom earning target in Rupees (₹)</p>
                      </div>
                      <div className="grid grid-cols-4 sm:flex items-center gap-1.5 w-full sm:w-auto">
                        {[25000, 50000, 100000, 200000].map(amt => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => setTargetInputVal(amt)}
                            className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-all text-center ${
                              Number(targetInputVal) === amt 
                                ? 'bg-teal-500 text-slate-950 border-teal-400' 
                                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            ₹{(amt / 1000)}K
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <span className="absolute left-3.5 top-2.5 text-xs font-black text-teal-400">₹</span>
                        <input
                          type="number"
                          step="1000"
                          min="1000"
                          value={targetInputVal}
                          onChange={(e) => setTargetInputVal(e.target.value)}
                          className={`w-full pl-8 pr-4 py-2 text-xs rounded-xl border font-black focus:outline-none focus:border-teal-400 ${inputBg}`}
                          placeholder="e.g. 50000"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs shadow hover:opacity-90 transition-all flex items-center gap-1.5 shrink-0"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save</span>
                      </button>
                    </div>
                  </form>
                )}

                {/* Target Metric Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mt-5">
                  <div className={`p-3 sm:p-4 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase tracking-wider">Target Goal</div>
                    <div className="text-lg sm:text-2xl font-black text-white mt-1">
                      {storeConfig.currencySymbol || '₹'}{monthlyTargetAmount.toLocaleString()}
                    </div>
                    <div className={`text-[9px] sm:text-[10px] ${textMuted} mt-0.5`}>Monthly objective</div>
                  </div>

                  <div className={`p-3 sm:p-4 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-[10px] sm:text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center justify-between">
                      <span>Earned</span>
                      <span className="text-[10px] font-black text-teal-400">{targetPercentAchieved}%</span>
                    </div>
                    <div className="text-lg sm:text-2xl font-black text-emerald-400 mt-1">
                      {storeConfig.currencySymbol || '₹'}{currentMonthEarned.toLocaleString()}
                    </div>
                    <div className={`text-[9px] sm:text-[10px] ${textMuted} mt-0.5`}>{currentMonthData.paidOrdersCount} paid orders</div>
                  </div>

                  <div className={`p-3 sm:p-4 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-[10px] sm:text-[11px] font-bold text-amber-400 uppercase tracking-wider">Remaining</div>
                    <div className="text-lg sm:text-2xl font-black text-amber-400 mt-1">
                      {storeConfig.currencySymbol || '₹'}{targetRemainingAmount.toLocaleString()}
                    </div>
                    <div className={`text-[9px] sm:text-[10px] ${textMuted} mt-0.5`}>
                      {targetRemainingAmount === 0 ? 'Goal exceeded!' : 'Needed to hit goal'}
                    </div>
                  </div>

                  <div className={`p-3 sm:p-4 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-[10px] sm:text-[11px] font-bold text-sky-400 uppercase tracking-wider flex items-center justify-between">
                      <span>Daily Pace</span>
                      <span className="text-[9px] sm:text-[10px] font-bold text-slate-400">{daysLeftInMonth}d left</span>
                    </div>
                    <div className="text-lg sm:text-2xl font-black text-sky-400 mt-1">
                      {storeConfig.currencySymbol || '₹'}{dailyRunRateRequired.toLocaleString()}<span className="text-xs font-normal text-slate-400">/d</span>
                    </div>
                    <div className={`text-[9px] sm:text-[10px] ${textMuted} mt-0.5`}>Pace needed</div>
                  </div>
                </div>

                {/* Visual Animated Progress Bar */}
                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Monthly Goal Progress</span>
                    </span>
                    <span className="font-black text-teal-400 text-xs sm:text-sm">
                      {targetPercentAchieved}% <span className={`text-[10px] sm:text-xs font-normal ${textMuted}`}>({storeConfig.currencySymbol || '₹'}{currentMonthEarned.toLocaleString()} of {storeConfig.currencySymbol || '₹'}{monthlyTargetAmount.toLocaleString()})</span>
                    </span>
                  </div>

                  <div className="w-full h-3 sm:h-3.5 rounded-full bg-slate-800/80 p-0.5 overflow-hidden border border-slate-700/60">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 via-emerald-400 to-amber-400 transition-all duration-700 shadow-sm"
                      style={{ width: `${Math.max(3, targetPercentAchieved)}%` }}
                    />
                  </div>

                  {/* Milestone Markers */}
                  <div className="flex justify-between text-[10px] font-bold text-slate-500 px-1">
                    <span>0%</span>
                    <span className="hidden sm:inline">25% (₹{((monthlyTargetAmount * 0.25) / 1000).toFixed(0)}k)</span>
                    <span>50% (₹{((monthlyTargetAmount * 0.5) / 1000).toFixed(0)}k)</span>
                    <span className="hidden sm:inline">75% (₹{((monthlyTargetAmount * 0.75) / 1000).toFixed(0)}k)</span>
                    <span className="text-emerald-400">100% Target</span>
                  </div>
                </div>

                {/* Pace Notification Strip */}
                <div className={`mt-4 p-3 rounded-2xl border text-xs font-medium flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 ${
                  targetPercentAchieved >= 100 
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' 
                    : targetPercentAchieved >= 50
                    ? 'border-teal-500/30 bg-teal-500/10 text-teal-300'
                    : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                }`}>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-current animate-ping shrink-0" />
                    <span>
                      {targetPercentAchieved >= 100
                        ? `🎉 Congratulations! You have fully achieved this month's revenue target of ₹${monthlyTargetAmount.toLocaleString()}!`
                        : targetPercentAchieved >= 50
                        ? `🔥 Over halfway to your goal! Close ₹${targetRemainingAmount.toLocaleString()} more at ~₹${dailyRunRateRequired}/day to crush this month's target.`
                        : `⚡ Current Pace: Maintain ₹${dailyRunRateRequired}/day over the next ${daysLeftInMonth} days to hit your target of ₹${monthlyTargetAmount.toLocaleString()}.`
                      }
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpenAddProduct('reels-bundle')}
                    className="self-end sm:self-auto inline-flex items-center gap-1 text-[11px] font-black underline hover:opacity-80 shrink-0"
                  >
                    + Add New Bundle
                  </button>
                </div>
              </div>

              {/* Revenue Distribution & Quick Links Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Revenue Breakdown */}
                <div className={`lg:col-span-2 p-6 rounded-3xl border shadow-sm space-y-4 ${bgCard}`}>
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h3 className="font-black text-sm uppercase tracking-wide">Category Sales Distribution</h3>
                    <span className={`text-xs ${textMuted}`}>Based on current filter</span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="flex items-center gap-1.5">
                          <Film className="w-3.5 h-3.5 text-purple-400" /> Reels Bundles Revenue
                        </span>
                        <span>{storeConfig.currencySymbol}{reelsRevenue}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div 
                          className="h-full bg-purple-400 rounded-full" 
                          style={{ width: `${totalSalesRevenue ? Math.round((reelsRevenue / totalSalesRevenue) * 100) : 60}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="flex items-center gap-1.5">
                          <Download className="w-3.5 h-3.5 text-amber-400" /> Digital Products Revenue
                        </span>
                        <span>{storeConfig.currencySymbol}{digitalRevenue}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div 
                          className="h-full bg-amber-400 rounded-full" 
                          style={{ width: `${totalSalesRevenue ? Math.round((digitalRevenue / totalSalesRevenue) * 100) : 40}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Shortcuts */}
                <div className={`p-6 rounded-3xl border shadow-sm space-y-4 ${bgCard}`}>
                  <h3 className="font-black text-sm uppercase tracking-wide pb-2 border-b border-slate-800">
                    Quick Operations
                  </h3>
                  <div className="space-y-2 text-xs font-bold">
                    <button
                      onClick={() => handleOpenAddProduct('reels-bundle')}
                      className={`w-full p-3 rounded-2xl border flex items-center justify-between text-left transition-all ${
                        isDark ? 'border-slate-800 hover:bg-slate-800/40 text-slate-200' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Film className="w-4 h-4 text-purple-400" />
                        <span>+ Add Reels Bundle</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>

                    <button
                      onClick={() => handleOpenAddProduct('digital-product')}
                      className={`w-full p-3 rounded-2xl border flex items-center justify-between text-left transition-all ${
                        isDark ? 'border-slate-800 hover:bg-slate-800/40 text-slate-200' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Download className="w-4 h-4 text-amber-400" />
                        <span>+ Add Digital Product</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>

                    <button
                      onClick={() => setIsManualOrderModalOpen(true)}
                      className={`w-full p-3 rounded-2xl border flex items-center justify-between text-left transition-all ${
                        isDark ? 'border-slate-800 hover:bg-slate-800/40 text-slate-200' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <ShoppingCart className="w-4 h-4 text-emerald-400" />
                        <span>+ Create Manual Order</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>

                    <button
                      onClick={() => setIsAddCouponModalOpen(true)}
                      className={`w-full p-3 rounded-2xl border flex items-center justify-between text-left transition-all ${
                        isDark ? 'border-slate-800 hover:bg-slate-800/40 text-slate-200' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-amber-400" />
                        <span>+ Create Discount Coupon</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>

                    <button
                      onClick={() => setActiveTab('appearance')}
                      className={`w-full p-3 rounded-2xl border flex items-center justify-between text-left transition-all ${
                        isDark ? 'border-slate-800 hover:bg-slate-800/40 text-slate-200' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Palette className="w-4 h-4 text-teal-400" />
                        <span>Customize Store Appearance</span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Monthly Sales & Product-Wise Breakdown */}
              <div className={`p-4 sm:p-7 rounded-3xl border shadow-lg space-y-4 sm:space-y-5 ${bgCard}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-teal-500/10 text-teal-400 flex items-center justify-center shrink-0 border border-teal-500/30">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <h3 className="font-black text-xs sm:text-sm uppercase tracking-wide text-white">
                          Monthly Sales & Products
                        </h3>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          {selectedMonthFilter === 'all' ? 'All Time' : activeMonthView?.label || currentMonthData.label}
                        </span>
                      </div>
                      <p className={`text-[11px] sm:text-xs ${textMuted} mt-0.5`}>
                        Inspect exactly which reels bundle or digital product sold and its revenue share.
                      </p>
                    </div>
                  </div>

                  {/* Month Filter Selector */}
                  <div className="flex items-center gap-2 w-full md:w-auto">
                    <span className="text-xs font-bold text-slate-400 whitespace-nowrap hidden sm:inline">Select Period:</span>
                    <select
                      value={selectedMonthFilter}
                      onChange={(e) => setSelectedMonthFilter(e.target.value)}
                      className={`w-full sm:w-auto px-3 py-2 text-xs rounded-xl border font-black focus:outline-none focus:border-teal-400 cursor-pointer ${inputBg}`}
                    >
                      <option value="current">📅 This Month ({currentMonthData.label})</option>
                      {monthlyAnalyticsData
                        .filter(m => m.key !== currentMonthKey)
                        .map(m => (
                          <option key={m.key} value={m.key}>
                            📁 {m.label} ({storeConfig.currencySymbol || '₹'}{m.totalRevenue.toLocaleString()})
                          </option>
                        ))
                      }
                      <option value="all">🌐 All Time Cumulative</option>
                    </select>
                  </div>
                </div>

                {/* Summary Strip for Active Period */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                  <div className={`p-3 sm:p-3.5 rounded-2xl border ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Period Revenue</div>
                    <div className="text-base sm:text-lg font-black text-emerald-400 mt-0.5">
                      {storeConfig.currencySymbol || '₹'}{activePeriodRevenue.toLocaleString()}
                    </div>
                  </div>

                  <div className={`p-3 sm:p-3.5 rounded-2xl border ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Total Units Sold</div>
                    <div className="text-base sm:text-lg font-black text-teal-400 mt-0.5">
                      {activePeriodUnits} Units
                    </div>
                  </div>

                  <div className={`p-3 sm:p-3.5 rounded-2xl border ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Total Orders</div>
                    <div className="text-base sm:text-lg font-black text-sky-400 mt-0.5">
                      {activePeriodOrders}
                    </div>
                  </div>

                  <div className={`p-3 sm:p-3.5 rounded-2xl border ${isDark ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-50 border-slate-200'} truncate`}>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Top Selling Product</div>
                    <div className="text-xs font-black text-amber-400 mt-1 truncate" title={topProductThisPeriod?.title || 'None'}>
                      {topProductThisPeriod ? topProductThisPeriod.title : 'No sales yet'}
                    </div>
                  </div>
                </div>

                {/* Product Breakdown Table */}
                {activeMonthProductsList.length === 0 ? (
                  <div className={`p-10 rounded-2xl border text-center space-y-2 ${isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                      <ShoppingCart className="w-6 h-6" />
                    </div>
                    <h4 className="font-black text-sm text-slate-200">No Sales Recorded for This Period</h4>
                    <p className={`text-xs ${textMuted} max-w-sm mx-auto`}>
                      No bundles or digital products have been purchased yet in this timeframe. Promote your reels bundles to generate sales!
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-slate-800">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className={`border-b border-slate-800 text-[11px] font-black uppercase text-slate-400 ${isDark ? 'bg-slate-900/80' : 'bg-slate-100'}`}>
                          <th className="py-3 px-4">Bundle / Product</th>
                          <th className="py-3 px-4">Type</th>
                          <th className="py-3 px-4 text-center">Units Sold</th>
                          <th className="py-3 px-4 text-right">Revenue</th>
                          <th className="py-3 px-4">Revenue Share</th>
                          <th className="py-3 px-4 text-center">Quick Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 font-medium">
                        {activeMonthProductsList.map((prod) => {
                          const sharePct = activePeriodRevenue > 0 ? Math.round((prod.revenue / activePeriodRevenue) * 100) : 0;
                          return (
                            <tr key={prod.id} className="hover:bg-slate-800/30 transition-colors">
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-3">
                                  {prod.thumbnail ? (
                                    <img
                                      src={prod.thumbnail}
                                      alt={prod.title}
                                      className="w-10 h-10 rounded-xl object-cover bg-slate-800 shrink-0 border border-slate-700"
                                      onError={(e) => {
                                        e.target.src = 'https://media-cdn.cosmofeed.com/chat/Neon-4000--Cartoon-Video-Bundle-2026-10-10-03-03-49.png?w=1200&q=75';
                                      }}
                                    />
                                  ) : (
                                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/30">
                                      <Film className="w-5 h-5" />
                                    </div>
                                  )}
                                  <div className="min-w-0">
                                    <div className="font-black text-white truncate max-w-xs sm:max-w-md" title={prod.title}>
                                      {prod.title}
                                    </div>
                                    <div className="text-[10px] text-slate-400">
                                      ID: {prod.id}
                                    </div>
                                  </div>
                                </div>
                              </td>

                              <td className="py-3 px-4 whitespace-nowrap">
                                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                                  prod.type === 'reels-bundle' 
                                    ? 'bg-purple-500/15 text-purple-400 border border-purple-500/30' 
                                    : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                                }`}>
                                  {prod.type === 'reels-bundle' ? 'Reels Bundle' : 'Digital Product'}
                                </span>
                              </td>

                              <td className="py-3 px-4 text-center font-black text-teal-400 whitespace-nowrap">
                                <span className="px-2.5 py-1 rounded-lg bg-teal-500/10 border border-teal-500/20">
                                  {prod.unitsSold} {prod.unitsSold === 1 ? 'sale' : 'sales'}
                                </span>
                              </td>

                              <td className="py-3 px-4 text-right font-black text-emerald-400 whitespace-nowrap">
                                {storeConfig.currencySymbol || '₹'}{prod.revenue.toLocaleString()}
                              </td>

                              <td className="py-3 px-4 min-w-[130px]">
                                <div className="space-y-1">
                                  <div className="flex justify-between text-[10px] font-bold text-slate-400">
                                    <span>{sharePct}% of month</span>
                                  </div>
                                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                                    <div
                                      className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400"
                                      style={{ width: `${Math.min(100, Math.max(4, sharePct))}%` }}
                                    />
                                  </div>
                                </div>
                              </td>

                              <td className="py-3 px-4 text-center whitespace-nowrap">
                                <button
                                  onClick={() => {
                                    if (prod.type === 'reels-bundle') {
                                      const found = reelsBundles.find(r => r.id === prod.id || r.title === prod.title);
                                      setEditingProduct({
                                        type: 'reels-bundle',
                                        data: found ? { ...found } : { ...prod, reelCount: 1000, personalPrice: 99, resellerPrice: 199, googleDriveLink: 'https://drive.google.com' }
                                      });
                                    } else {
                                      const found = digitalProducts.find(d => d.id === prod.id || d.title === prod.title);
                                      setEditingProduct({
                                        type: 'digital-product',
                                        data: found ? { ...found } : { ...prod, price: 99, format: 'PDF / Drive', downloadUrl: 'https://drive.google.com' }
                                      });
                                    }
                                  }}
                                  className="px-3 py-1.5 rounded-xl border border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 text-xs font-black transition-all inline-flex items-center gap-1 shadow-sm"
                                  title="Edit Product, Links & Bonuses"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                  <span>Edit Product</span>
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Multi-Agency & Partner Breakdown Matrix */}
              <div className={`p-4 sm:p-7 rounded-3xl border shadow-lg space-y-4 sm:space-y-5 ${bgCard} border-teal-500/20`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-teal-500/10 text-teal-400 flex items-center justify-center shrink-0 border border-teal-500/30">
                      <Building2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <h3 className="font-black text-xs sm:text-sm uppercase tracking-wide text-white">
                          Multi-Agency & Partner Performance
                        </h3>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-500/15 text-teal-400 border border-teal-500/30">
                          {agencyPerformance.length} Channels Active
                        </span>
                      </div>
                      <p className={`text-[11px] sm:text-xs ${textMuted} mt-0.5`}>
                        Track independent agency sales, product selling prices, incurred costs (laagat), and net profits (munafa).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setManualOrderForm(prev => ({ ...prev, agency: 'Apex Media Agency' }));
                        setIsManualOrderModalOpen(true);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 text-xs font-black transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer hover:scale-105"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>+ Add Agency Sale</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('agencies')}
                      className="px-3 py-2 rounded-xl border border-slate-700 hover:border-teal-400 text-slate-300 hover:text-white text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span>Agency Hub →</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-slate-800">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className={`border-b border-slate-800 text-[11px] font-black uppercase text-slate-400 ${isDark ? 'bg-slate-900/80' : 'bg-slate-100'}`}>
                        <th className="py-3 px-4">Agency / Channel</th>
                        <th className="py-3 px-4 text-center">Deals</th>
                        <th className="py-3 px-4 text-right">Selling Total (Bika)</th>
                        <th className="py-3 px-4 text-right">Cost (Laagat)</th>
                        <th className="py-3 px-4 text-right">Net Profit (Munafa)</th>
                        <th className="py-3 px-4 text-center">Margin</th>
                        <th className="py-3 px-4">Sales Share</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-medium">
                      {agencyPerformance.map((ag) => {
                        const share = totalSalesRevenue > 0 ? Math.round((ag.revenue / totalSalesRevenue) * 100) : 0;
                        const margin = ag.revenue > 0 ? Math.round((ag.profit / ag.revenue) * 100) : 100;
                        const isDirect = ag.name === 'Dizozet Store (Direct)';
                        return (
                          <tr key={ag.name} className="hover:bg-slate-800/30 transition-colors">
                            <td className="py-3.5 px-4 font-bold text-white flex items-center gap-2">
                              {isDirect ? (
                                <span className="p-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
                                  <Zap className="w-3.5 h-3.5" />
                                </span>
                              ) : (
                                <span className="p-1 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/30">
                                  <Building2 className="w-3.5 h-3.5" />
                                </span>
                              )}
                              <span>{ag.name}</span>
                            </td>
                            <td className="py-3.5 px-4 text-center font-bold text-slate-300">
                              {ag.ordersCount}
                            </td>
                            <td className="py-3.5 px-4 text-right font-black text-emerald-400">
                              {storeConfig.currencySymbol}{ag.revenue.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 text-right font-bold text-rose-400">
                              {storeConfig.currencySymbol}{ag.cost.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 text-right font-black text-cyan-400">
                              +{storeConfig.currencySymbol}{ag.profit.toLocaleString()}
                            </td>
                            <td className="py-3.5 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                margin >= 70 ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                              }`}>
                                {margin}%
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <div className="flex items-center gap-2">
                                <div className="w-20 sm:w-28 h-2 rounded-full bg-slate-800 overflow-hidden">
                                  <div
                                    className={`h-full rounded-full ${isDirect ? 'bg-amber-400' : 'bg-teal-400'}`}
                                    style={{ width: `${Math.max(4, share)}%` }}
                                  />
                                </div>
                                <span className="text-[10px] font-bold text-slate-400">{share}%</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 2. ORDERS & SALES TAB                                */}
          {/* ==================================================== */}
          {effectiveTab === 'orders' && (
            <div className="space-y-6">
              
              {/* Controls Strip */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
                  
                  {/* Search */}
                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      placeholder="Search name, phone, order ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className={`w-full pl-10 pr-4 py-2 text-xs rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                    />
                  </div>

                  {/* Status, Date & Agency Filters grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full sm:w-auto">
                    {/* Agency Filter */}
                    <select
                      value={orderAgencyFilter}
                      onChange={(e) => setOrderAgencyFilter(e.target.value)}
                      className={`w-full px-3 py-2 text-xs rounded-xl border font-bold focus:outline-none ${inputBg}`}
                    >
                      <option value="All">All Channels & Agencies</option>
                      {allKnownAgencies.map((ag) => (
                        <option key={ag} value={ag}>
                          {ag === 'Dizozet Store (Direct)' ? '⚡ ' : '🏢 '} {ag}
                        </option>
                      ))}
                    </select>

                    {/* Status Filter */}
                    <select
                      value={orderStatusFilter}
                      onChange={(e) => setOrderStatusFilter(e.target.value)}
                      className={`w-full px-3 py-2 text-xs rounded-xl border font-bold focus:outline-none ${inputBg}`}
                    >
                      <option value="All">All Statuses</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Processing">Processing</option>
                      <option value="Pending">Pending</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    {/* Date Filter */}
                    <select
                      value={orderDateRange}
                      onChange={(e) => setOrderDateRange(e.target.value)}
                      className={`w-full px-3 py-2 text-xs rounded-xl border font-bold focus:outline-none ${inputBg}`}
                    >
                      <option value="all">All Dates</option>
                      <option value="today">Today</option>
                      <option value="week">Last 7 Days</option>
                      <option value="month">Last 30 Days</option>
                    </select>
                  </div>

                </div>

                <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full md:w-auto justify-end">
                  <button
                    onClick={handleExportSalesCSV}
                    className="px-3 sm:px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <FileSpreadsheet className="w-4 h-4 shrink-0" />
                    <span className="truncate">Download CSV</span>
                  </button>

                  <button
                    onClick={() => setIsManualOrderModalOpen(true)}
                    className="px-3 sm:px-3.5 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 shrink-0" />
                    <span className="truncate">+ Create Order</span>
                  </button>
                </div>
              </div>

              {/* Orders Table */}
              <div className={`rounded-3xl border shadow-sm overflow-hidden ${bgCard}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className={`font-black uppercase border-b ${isDark ? 'bg-[#0f172a] text-slate-300 border-slate-800' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                      <tr>
                        <th className="p-4">Order ID & Date</th>
                        <th className="p-4">Customer Details</th>
                        <th className="p-4">Agency / Channel</th>
                        <th className="p-4">Product Bought</th>
                        <th className="p-4">Sale Price (Bika)</th>
                        <th className="p-4">Cost & Profit</th>
                        <th className="p-4">Order Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isDark ? 'divide-slate-800/80 text-slate-300' : 'divide-slate-100 text-slate-700'}`}>
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="p-12 text-center text-slate-500 font-medium">
                            No orders found matching the filter criteria.
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map((ord) => (
                          <tr key={ord.orderId} className={hoverRow}>
                            
                            <td className="p-4 whitespace-nowrap">
                              <div className="font-mono font-black text-teal-400">{ord.orderId}</div>
                              <div className={`text-[11px] ${textMuted}`}>
                                {new Date(ord.date).toLocaleDateString()} {new Date(ord.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </div>
                            </td>

                            <td className="p-4">
                              <div className="font-bold">{ord.customer?.name || 'Customer'}</div>
                              <div className="text-[11px] font-mono text-slate-400">{ord.customer?.phone}</div>
                              <div className={`text-[10px] ${textMuted}`}>{ord.customer?.email}</div>
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              {ord.agency && ord.agency !== 'Dizozet Store (Direct)' ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-500/15 text-teal-400 border border-teal-500/30 font-bold text-[10px]">
                                  <Building2 className="w-3 h-3" />
                                  <span>{ord.agency}</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold text-[10px]">
                                  <Zap className="w-3 h-3" />
                                  <span>Dizozet Direct</span>
                                </span>
                              )}
                              {ord.notes && (
                                <div className={`text-[10px] ${textMuted} truncate max-w-[130px] mt-0.5`} title={ord.notes}>
                                  📝 {ord.notes}
                                </div>
                              )}
                            </td>

                            <td className="p-4 max-w-xs">
                              <div className="font-semibold line-clamp-2">
                                {(ord.items || []).map(i => `${i.title} (${i.planName || 'x' + (i.quantity || 1)})`).join(', ')}
                              </div>
                              <div className="text-[10px] text-teal-400 font-bold mt-0.5">
                                {ord.items?.length || 1} item(s)
                              </div>
                            </td>

                            <td className="p-4 whitespace-nowrap font-black text-sm text-emerald-400">
                              {storeConfig.currencySymbol}{ord.total}
                              {ord.discount > 0 && (
                                <span className="text-[10px] text-emerald-400 font-bold block">
                                  Saved {storeConfig.currencySymbol}{ord.discount}
                                </span>
                              )}
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              <div className="font-bold text-xs text-cyan-400">
                                +₹{((ord.total || 0) - (Number(ord.cost) || 0)).toLocaleString()}
                              </div>
                              <div className="text-[10px] text-rose-400 font-semibold mt-0.5">
                                Cost: ₹{(Number(ord.cost) || 0).toLocaleString()}
                              </div>
                            </td>

                            <td className="p-4 whitespace-nowrap">
                              <select
                                value={ord.orderStatus || 'Delivered'}
                                onChange={(e) => updateOrderStatus(ord.orderId, e.target.value)}
                                className={`px-2.5 py-1 text-[11px] font-black rounded-lg border focus:outline-none ${
                                  ord.orderStatus === 'Delivered'
                                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                    : ord.orderStatus === 'Processing'
                                    ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                                    : ord.orderStatus === 'Pending'
                                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                    : 'bg-red-500/10 text-red-400 border-red-500/30'
                                }`}
                              >
                                <option value="Delivered">Delivered</option>
                                <option value="Processing">Processing</option>
                                <option value="Pending">Pending</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                              <div className={`text-[10px] ${textMuted} mt-1`}>{ord.paymentMethod}</div>
                            </td>

                            <td className="p-4 text-right whitespace-nowrap">
                              <div className="flex items-center justify-end gap-1.5">
                                {/* Resend Telegram Alert */}
                                <button
                                  type="button"
                                  onClick={() => handleResendTelegramForOrder(ord)}
                                  className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400 hover:bg-sky-500/20 transition-colors"
                                  title="Send / Resend Telegram Alert to @Dizozet_bot"
                                >
                                  <Bot className="w-4 h-4" />
                                </button>

                                {/* Copy Google Drive Links */}
                                <button
                                  type="button"
                                  onClick={() => handleCopyDriveLinks(ord)}
                                  className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-colors"
                                  title="Copy Google Drive Links to Clipboard"
                                >
                                  <Copy className="w-4 h-4" />
                                </button>

                                {/* WhatsApp Customer */}
                                {ord.customer?.phone && (
                                  <a
                                    href={`https://wa.me/${ord.customer.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(ord.customer.name || '')}%2C%20thank%20you%20for%20ordering%20from%20Dizozet!%20Here%20is%20your%20instant%20access%20link%20for%20order%20${ord.orderId}%3A%20${encodeURIComponent(ord.items?.[0]?.driveLink || 'https://drive.google.com')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                                    title="Send WhatsApp Delivery Link to Customer"
                                  >
                                    <MessageCircle className="w-4 h-4" />
                                  </a>
                                )}

                                <button
                                  onClick={() => setSelectedOrderDetails(ord)}
                                  className={`p-1.5 rounded-lg transition-colors ${
                                    isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                  }`}
                                  title="View Order Details"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>

                                <button
                                  onClick={() => {
                                    if (window.confirm(`Delete order ${ord.orderId}?`)) {
                                      deleteOrder(ord.orderId);
                                      showNotification('Order removed.');
                                    }
                                  }}
                                  className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                                  title="Delete Order"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>

                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 2B. DEDICATED AGENCY & MULTI-CHANNEL SALES HUB       */}
          {/* ==================================================== */}
          {effectiveTab === 'agencies' && (
            <div className="space-y-6">
              
              {/* Top Hub Banner & Header */}
              <div className={`p-5 sm:p-7 rounded-3xl border shadow-lg ${bgCard} border-teal-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4`}>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500/20 to-emerald-500/10 text-teal-400 flex items-center justify-center shrink-0 border border-teal-500/30 shadow-inner">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg sm:text-xl font-black text-white">Agency & Partner Sales Hub</h2>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-teal-500/15 text-teal-400 border border-teal-500/30">
                        Multi-Agency Pro
                      </span>
                    </div>
                    <p className={`text-xs ${textMuted} mt-0.5 max-w-xl`}>
                      Track external agency deals, product sales amounts, ad/production costs (laagat), and net profits (munafa) all rolled up into your master ledger.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                  <button
                    onClick={handleExportSalesCSV}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-300 text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                    <span>Export CSV</span>
                  </button>

                  <button
                    onClick={() => {
                      setManualOrderForm(prev => ({ ...prev, agency: 'Apex Media Agency' }));
                      setIsManualOrderModalOpen(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 text-slate-950 font-black text-xs transition-all flex items-center gap-1.5 shadow-lg shadow-teal-500/20 active:scale-95 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ Add Agency Sale</span>
                  </button>
                </div>
              </div>

              {/* 4 Agency KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`p-5 rounded-3xl border shadow-sm space-y-1 ${bgCard} border-teal-500/20`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                    <span className="text-teal-400">Total Agency Sales</span>
                    <DollarSign className="w-4 h-4 text-teal-400" />
                  </div>
                  <div className="text-3xl font-black text-teal-400">
                    {storeConfig.currencySymbol}{agencyTotalRevenue.toLocaleString()}
                  </div>
                  <p className={`text-[11px] ${textMuted}`}>Across {agencyOrdersList.length} agency deals</p>
                </div>

                <div className={`p-5 rounded-3xl border shadow-sm space-y-1 ${bgCard} border-cyan-500/20`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                    <span className="text-cyan-400">Agency Net Profit</span>
                    <TrendingUp className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-3xl font-black text-cyan-400">
                    +{storeConfig.currencySymbol}{agencyTotalProfit.toLocaleString()}
                  </div>
                  <p className={`text-[11px] ${textMuted}`}>
                    {agencyTotalRevenue > 0 ? Math.round((agencyTotalProfit / agencyTotalRevenue) * 100) : 100}% agency margin
                  </p>
                </div>

                <div className={`p-5 rounded-3xl border shadow-sm space-y-1 ${bgCard} border-rose-500/20`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                    <span className="text-rose-400">Agency Costs (Laagat)</span>
                    <Tag className="w-4 h-4 text-rose-400" />
                  </div>
                  <div className="text-3xl font-black text-rose-400">
                    {storeConfig.currencySymbol}{agencyTotalCost.toLocaleString()}
                  </div>
                  <p className={`text-[11px] ${textMuted}`}>Ad spend & client fulfillment</p>
                </div>

                <div className={`p-5 rounded-3xl border shadow-sm space-y-1 ${bgCard} border-amber-500/20`}>
                  <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase">
                    <span className="text-amber-400">Partner Agencies</span>
                    <Building2 className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-3xl font-black text-amber-400">
                    {allKnownAgencies.filter(a => a !== 'Dizozet Store (Direct)').length}
                  </div>
                  <p className={`text-[11px] ${textMuted}`}>External channels connected</p>
                </div>
              </div>

              {/* Agency Breakdown Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {agencyPerformance.map((ag) => {
                  const isDirect = ag.name === 'Dizozet Store (Direct)';
                  const margin = ag.revenue > 0 ? Math.round((ag.profit / ag.revenue) * 100) : 100;
                  return (
                    <div key={ag.name} className={`p-5 rounded-3xl border space-y-3.5 shadow-sm transition-all ${bgCard} ${isDirect ? 'border-amber-500/30' : 'border-teal-500/30'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`p-1.5 rounded-xl ${isDirect ? 'bg-amber-500/10 text-amber-400' : 'bg-teal-500/10 text-teal-400'}`}>
                            {isDirect ? <Zap className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
                          </span>
                          <div>
                            <h4 className="font-black text-sm text-white">{ag.name}</h4>
                            <span className="text-[10px] text-slate-400 font-bold">{ag.ordersCount} deals recorded</span>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                          margin >= 70 ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                        }`}>
                          {margin}% margin
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                        <div>
                          <div className="text-[9px] font-bold text-slate-400 uppercase">Revenue</div>
                          <div className="text-xs font-black text-emerald-400 mt-0.5">₹{ag.revenue.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-[9px] font-bold text-slate-400 uppercase">Cost</div>
                          <div className="text-xs font-black text-rose-400 mt-0.5">₹{ag.cost.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-[9px] font-bold text-slate-400 uppercase">Profit</div>
                          <div className="text-xs font-black text-cyan-400 mt-0.5">+₹{ag.profit.toLocaleString()}</div>
                        </div>
                      </div>

                      <div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Top Selling Products:</div>
                        <div className="space-y-1">
                          {Object.entries(ag.productsSold || {}).slice(0, 3).map(([pName, count]) => (
                            <div key={pName} className="flex items-center justify-between text-[11px] text-slate-300 font-medium">
                              <span className="truncate pr-2">• {pName}</span>
                              <span className="text-teal-400 font-bold shrink-0">{count}x</span>
                            </div>
                          ))}
                          {Object.keys(ag.productsSold || {}).length === 0 && (
                            <span className="text-[10px] text-slate-500">No products recorded yet</span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setManualOrderForm(prev => ({ ...prev, agency: ag.name }));
                          setIsManualOrderModalOpen(true);
                        }}
                        className="w-full py-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-teal-400 hover:text-teal-300 font-bold text-xs border border-slate-700 transition-all flex items-center justify-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Sale for {ag.name}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Agency Orders Table */}
              <div className={`rounded-3xl border shadow-sm overflow-hidden ${bgCard}`}>
                <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-black text-sm uppercase text-white flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-teal-400" />
                      <span>All Agency Deals & Sales Ledger</span>
                    </h3>
                    <p className={`text-xs ${textMuted} mt-0.5`}>
                      Showing all deals with cost incurred (laagat) vs amount sold (bika) and net profit (munafa).
                    </p>
                  </div>

                  {/* Filter by Agency within this tab */}
                  <select
                    value={orderAgencyFilter}
                    onChange={(e) => setOrderAgencyFilter(e.target.value)}
                    className={`px-3 py-1.5 text-xs rounded-xl border font-bold focus:outline-none ${inputBg}`}
                  >
                    <option value="All">All Channels ({orders.length})</option>
                    {allKnownAgencies.map((ag) => (
                      <option key={ag} value={ag}>
                        {ag === 'Dizozet Store (Direct)' ? '⚡ ' : '🏢 '} {ag}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className={`font-black uppercase border-b ${isDark ? 'bg-[#0f172a] text-slate-300 border-slate-800' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                      <tr>
                        <th className="p-4">Order ID & Date</th>
                        <th className="p-4">Agency / Channel</th>
                        <th className="p-4">Client Details</th>
                        <th className="p-4">Product Bought</th>
                        <th className="p-4">Sale Price (Bika)</th>
                        <th className="p-4">Cost (Laagat)</th>
                        <th className="p-4">Net Profit (Munafa)</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isDark ? 'divide-slate-800/80 text-slate-300' : 'divide-slate-100 text-slate-700'}`}>
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="p-12 text-center text-slate-500 font-medium">
                            No agency sales found matching the current filter.
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map((ord) => {
                          const orderCost = Number(ord.cost) || 0;
                          const orderProfit = (ord.total || 0) - orderCost;
                          return (
                            <tr key={ord.orderId} className={hoverRow}>
                              <td className="p-4 whitespace-nowrap">
                                <div className="font-mono font-black text-teal-400">{ord.orderId}</div>
                                <div className={`text-[11px] ${textMuted}`}>
                                  {new Date(ord.date).toLocaleDateString()} {new Date(ord.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                              </td>

                              <td className="p-4 whitespace-nowrap">
                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                                  ord.agency && ord.agency !== 'Dizozet Store (Direct)' 
                                    ? 'bg-teal-500/15 text-teal-400 border border-teal-500/30' 
                                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                                }`}>
                                  {ord.agency && ord.agency !== 'Dizozet Store (Direct)' ? <Building2 className="w-3 h-3" /> : <Zap className="w-3 h-3" />}
                                  <span>{ord.agency || 'Dizozet Direct'}</span>
                                </span>
                                {ord.notes && (
                                  <div className={`text-[10px] ${textMuted} truncate max-w-[130px] mt-0.5`} title={ord.notes}>
                                    📝 {ord.notes}
                                  </div>
                                )}
                              </td>

                              <td className="p-4">
                                <div className="font-bold text-white">{ord.customer?.name || 'Client'}</div>
                                <div className="text-[11px] font-mono text-slate-400">{ord.customer?.phone}</div>
                                <div className={`text-[10px] ${textMuted}`}>{ord.customer?.city || 'India'}</div>
                              </td>

                              <td className="p-4 max-w-xs">
                                <div className="font-semibold line-clamp-2 text-slate-200">
                                  {(ord.items || []).map(i => i.title).join(', ')}
                                </div>
                                <div className="text-[10px] text-teal-400 font-bold mt-0.5">
                                  {ord.items?.length || 1} product item(s)
                                </div>
                              </td>

                              <td className="p-4 whitespace-nowrap font-black text-sm text-emerald-400">
                                ₹{ord.total}
                              </td>

                              <td className="p-4 whitespace-nowrap font-bold text-sm text-rose-400">
                                ₹{orderCost}
                              </td>

                              <td className="p-4 whitespace-nowrap font-black text-sm text-cyan-400">
                                +₹{orderProfit}
                              </td>

                              <td className="p-4 whitespace-nowrap">
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-extrabold border border-emerald-500/30">
                                  {ord.orderStatus || 'Delivered'}
                                </span>
                              </td>

                              <td className="p-4 text-right whitespace-nowrap">
                                <div className="flex items-center justify-end gap-1.5">
                                  {ord.customer?.phone && (
                                    <a
                                      href={`https://wa.me/${ord.customer.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(ord.customer.name || '')}%2C%20thank%20you%20for%20your%20order%20with%20${encodeURIComponent(ord.agency || 'Dizozet')}!`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                                      title="WhatsApp Client"
                                    >
                                      <MessageCircle className="w-4 h-4" />
                                    </a>
                                  )}

                                  <button
                                    onClick={() => setSelectedOrderDetails(ord)}
                                    className={`p-1.5 rounded-lg transition-colors ${
                                      isDark ? 'bg-slate-800 hover:bg-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                    }`}
                                    title="View Details"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </button>

                                  <button
                                    onClick={() => {
                                      if (window.confirm(`Delete sale ${ord.orderId}?`)) {
                                        deleteOrder(ord.orderId);
                                        showNotification('Order removed.');
                                      }
                                    }}
                                    className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                                    title="Delete Sale"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 3. REELS BUNDLES TAB (222,000+ VIDEOS)               */}
          {/* ==================================================== */}
          {effectiveTab === 'reels' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="Search 130+ reels bundles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 text-xs rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 w-full sm:w-auto">
                  <span className={`text-xs ${textMuted} font-semibold`}>
                    Total: <strong className="text-teal-400">{reelsBundles.length} Bundles</strong>
                  </span>
                  <button
                    onClick={() => handleOpenAddProduct('reels-bundle')}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> <span>+ Add Bundle</span>
                  </button>
                </div>
              </div>

              <div className={`rounded-3xl border shadow-sm overflow-hidden ${bgCard}`}>
                <div className="max-h-[680px] overflow-x-auto overflow-y-auto">
                  <table className="w-full text-left text-xs min-w-[700px]">
                    <thead className={`font-black uppercase sticky top-0 border-b z-10 ${isDark ? 'bg-[#0f172a] text-slate-300 border-slate-800' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                      <tr>
                        <th className="p-4">Reels Bundle</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Reels Count</th>
                        <th className="p-4">Personal / Reseller</th>
                        <th className="p-4">Google Drive Link</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isDark ? 'divide-slate-800/80 text-slate-300' : 'divide-slate-100 text-slate-700'}`}>
                      {reelsBundles.filter(r => r.title.toLowerCase().includes(searchTerm.toLowerCase()) || (r.category || '').toLowerCase().includes(searchTerm.toLowerCase())).map((reel) => (
                        <tr key={reel.id} className={hoverRow}>
                          
                          <td className="p-4 flex items-center gap-3">
                            <img
                              src={reel.thumbnail}
                              alt={reel.title}
                              className="w-12 h-12 rounded-xl object-cover bg-slate-900 border border-slate-800 shrink-0"
                              onError={(e) => {
                                e.target.src = 'https://media-cdn.cosmofeed.com/chat/Neon-4000--Cartoon-Video-Bundle-2026-10-10-03-03-49.png?w=1200&q=75';
                              }}
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-sm truncate max-w-xs">{reel.title}</div>
                              <div className={`text-[10px] font-mono ${textMuted}`}>ID: {reel.id}</div>
                            </div>
                          </td>

                          <td className="p-4 whitespace-nowrap">
                            <span className="px-2 py-0.5 rounded font-bold text-[11px] bg-purple-500/10 text-purple-400 border border-purple-500/20">
                              {reel.category}
                            </span>
                          </td>

                          <td className="p-4 font-bold whitespace-nowrap">
                            🎬 {reel.reelCount || 1000}+ Reels
                          </td>

                          <td className="p-4 whitespace-nowrap">
                            <div className="font-black text-teal-400">
                              Personal: {storeConfig.currencySymbol}{reel.personalPrice || 99}
                            </div>
                            <div className={`text-[11px] font-semibold ${textMuted}`}>
                              Reseller: {storeConfig.currencySymbol}{reel.resellerPrice || 199}
                            </div>
                          </td>

                          <td className="p-4 truncate max-w-xs font-mono text-[11px]">
                            {reel.googleDriveLink ? (
                              <a href={reel.googleDriveLink} target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:underline flex items-center gap-1">
                                <span>Open Folder</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : 'Drive Link Ready'}
                          </td>

                          <td className="p-4 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => setEditingProduct({ type: 'reels-bundle', data: { ...reel } })}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs bg-teal-500/15 text-teal-400 hover:bg-teal-500 hover:text-slate-950 border border-teal-500/30 transition-all shadow-sm"
                                title="Edit Bundle"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteProduct('reels-bundle', reel.id, reel.title)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-bold text-xs bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/20 transition-all"
                                title="Delete Bundle"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 4. DIGITAL PRODUCTS TAB                              */}
          {/* ==================================================== */}
          {effectiveTab === 'digital' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="Search digital products & toolkits..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 text-xs rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 w-full sm:w-auto">
                  <span className={`text-xs ${textMuted} font-semibold`}>
                    Total: <strong className="text-teal-400">{digitalProducts.length} Products</strong>
                  </span>
                  <button
                    onClick={() => handleOpenAddProduct('digital-product')}
                    className="px-3 sm:px-4 py-2 sm:py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> <span>+ Add Product</span>
                  </button>
                </div>
              </div>

              <div className={`rounded-3xl border shadow-sm overflow-hidden ${bgCard}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className={`font-black uppercase border-b ${isDark ? 'bg-[#0f172a] text-slate-300 border-slate-800' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                      <tr>
                        <th className="p-4">Product Name</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Format</th>
                        <th className="p-4">Price</th>
                        <th className="p-4">Rating</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isDark ? 'divide-slate-800/80 text-slate-300' : 'divide-slate-100 text-slate-700'}`}>
                      {digitalProducts.filter(d => d.title.toLowerCase().includes(searchTerm.toLowerCase())).map((item) => (
                        <tr key={item.id} className={hoverRow}>
                          
                          <td className="p-4 flex items-center gap-3">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              className="w-12 h-12 rounded-xl object-cover bg-slate-900 border border-slate-800 shrink-0"
                            />
                            <div className="min-w-0">
                              <div className="font-bold text-sm truncate max-w-xs">{item.title}</div>
                              <div className={`text-[11px] ${textMuted} line-clamp-1`}>{item.shortDescription}</div>
                            </div>
                          </td>

                          <td className="p-4 whitespace-nowrap">
                            <span className="px-2 py-0.5 rounded font-bold text-[11px] bg-teal-500/10 text-teal-400 border border-teal-500/20">
                              {item.category}
                            </span>
                          </td>

                          <td className={`p-4 font-semibold whitespace-nowrap ${textMuted}`}>
                            {item.format || 'Digital Download'}
                          </td>

                          <td className="p-4 font-black text-sm whitespace-nowrap">
                            {storeConfig.currencySymbol}{item.price}
                          </td>

                          <td className="p-4 whitespace-nowrap text-amber-400 font-bold">
                            ★ {item.rating || 4.9}
                          </td>

                          <td className="p-4 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => setEditingProduct({ type: 'digital-product', data: { ...item } })}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs bg-teal-500/15 text-teal-400 hover:bg-teal-500 hover:text-slate-950 border border-teal-500/30 transition-all shadow-sm"
                                title="Edit Product"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteProduct('digital-product', item.id, item.title)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-bold text-xs bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/20 transition-all"
                                title="Delete Product"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 4B. ALL-IN-ONE MEGA PASS CONFIGURATION TAB           */}
          {/* ==================================================== */}
          {effectiveTab === 'plans' && (
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-6 max-w-4xl ${bgCard}`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                    <h3 className="font-black text-lg text-white">All-in-One Mega Pass Settings & Pricing</h3>
                  </div>
                  <p className={`text-xs ${textMuted} mt-1`}>
                    Edit the "Unlock Every Reels Bundle in One Plan" section headline, prices, WhatsApp number, and perks.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveAllInOnePlan}
                  className="px-6 py-2.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-orange-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Pass Settings</span>
                </button>
              </div>

              {/* Section Header Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase mb-1.5 text-amber-400">Section Badge</label>
                  <input
                    type="text"
                    value={plansForm.badge}
                    onChange={(e) => setPlansForm(prev => ({ ...prev, badge: e.target.value }))}
                    placeholder="ALL-IN-ONE MEGA PASS"
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-bold focus:outline-none focus:border-amber-400 ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-black uppercase mb-1.5 text-emerald-400">WhatsApp Order Mobile Number</label>
                  <input
                    type="text"
                    value={plansForm.whatsappNumber}
                    onChange={(e) => setPlansForm(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                    placeholder="917895768118"
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-bold focus:outline-none focus:border-emerald-400 ${inputBg}`}
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">Includes country code (e.g. 917895768118). When visitors click buy on these plans, it opens WhatsApp directly.</span>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase mb-1.5">Section Main Headline</label>
                  <input
                    type="text"
                    value={plansForm.title}
                    onChange={(e) => setPlansForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Unlock Every Reels Bundle in One Plan"
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-bold focus:outline-none focus:border-amber-400 ${inputBg}`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-black uppercase mb-1.5">Section Subtitle</label>
                  <input
                    type="text"
                    value={plansForm.subtitle}
                    onChange={(e) => setPlansForm(prev => ({ ...prev, subtitle: e.target.value }))}
                    placeholder="Choose Personal or Reseller access, pay once, and unlock every bundle with instant Google Drive delivery."
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-medium focus:outline-none focus:border-amber-400 ${inputBg}`}
                  />
                </div>
              </div>

              {/* Two Column Cards for Personal vs Reseller Plans */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                
                {/* 1. Personal Lifetime Access Plan */}
                <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'} space-y-4`}>
                  <div className="flex items-center justify-between border-b pb-2 border-slate-700/50">
                    <span className="text-xs font-black uppercase tracking-wider text-amber-400">Personal Access Plan</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">Standard</span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Plan Title</label>
                    <input
                      type="text"
                      value={plansForm.personalTitle}
                      onChange={(e) => setPlansForm(prev => ({ ...prev, personalTitle: e.target.value }))}
                      className={`w-full px-3 py-2 text-xs rounded-xl border font-semibold ${inputBg}`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase mb-1 text-emerald-400">Offer Price (₹)</label>
                      <input
                        type="number"
                        value={plansForm.personalPrice}
                        onChange={(e) => setPlansForm(prev => ({ ...prev, personalPrice: e.target.value }))}
                        className={`w-full px-3 py-2 text-sm font-black text-emerald-400 rounded-xl border ${inputBg}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase mb-1 text-slate-400">Cut Price (₹)</label>
                      <input
                        type="number"
                        value={plansForm.personalOriginalPrice}
                        onChange={(e) => setPlansForm(prev => ({ ...prev, personalOriginalPrice: e.target.value }))}
                        className={`w-full px-3 py-2 text-xs rounded-xl border line-through text-slate-400 ${inputBg}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Discount Tag (e.g. 79% OFF)</label>
                    <input
                      type="text"
                      value={plansForm.personalDiscount}
                      onChange={(e) => setPlansForm(prev => ({ ...prev, personalDiscount: e.target.value }))}
                      className={`w-full px-3 py-2 text-xs rounded-xl border font-semibold ${inputBg}`}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Description</label>
                    <input
                      type="text"
                      value={plansForm.personalDescription}
                      onChange={(e) => setPlansForm(prev => ({ ...prev, personalDescription: e.target.value }))}
                      className={`w-full px-3 py-2 text-xs rounded-xl border ${inputBg}`}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Plan Perks / Features (1 per line)</label>
                    <textarea
                      rows={5}
                      value={plansForm.personalFeaturesText}
                      onChange={(e) => setPlansForm(prev => ({ ...prev, personalFeaturesText: e.target.value }))}
                      className={`w-full p-3 text-xs rounded-xl border font-mono ${inputBg}`}
                    />
                  </div>
                </div>

                {/* 2. Reseller Commercial License Plan */}
                <div className={`p-5 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'} space-y-4`}>
                  <div className="flex items-center justify-between border-b pb-2 border-slate-700/50">
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-400">Reseller License Plan</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">100% Profit</span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Plan Title</label>
                    <input
                      type="text"
                      value={plansForm.resellerTitle}
                      onChange={(e) => setPlansForm(prev => ({ ...prev, resellerTitle: e.target.value }))}
                      className={`w-full px-3 py-2 text-xs rounded-xl border font-semibold ${inputBg}`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-black uppercase mb-1 text-emerald-400">Offer Price (₹)</label>
                      <input
                        type="number"
                        value={plansForm.resellerPrice}
                        onChange={(e) => setPlansForm(prev => ({ ...prev, resellerPrice: e.target.value }))}
                        className={`w-full px-3 py-2 text-sm font-black text-emerald-400 rounded-xl border ${inputBg}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase mb-1 text-slate-400">Cut Price (₹)</label>
                      <input
                        type="number"
                        value={plansForm.resellerOriginalPrice}
                        onChange={(e) => setPlansForm(prev => ({ ...prev, resellerOriginalPrice: e.target.value }))}
                        className={`w-full px-3 py-2 text-xs rounded-xl border line-through text-slate-400 ${inputBg}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Discount Tag (e.g. 80% OFF)</label>
                    <input
                      type="text"
                      value={plansForm.resellerDiscount}
                      onChange={(e) => setPlansForm(prev => ({ ...prev, resellerDiscount: e.target.value }))}
                      className={`w-full px-3 py-2 text-xs rounded-xl border font-semibold ${inputBg}`}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Description</label>
                    <input
                      type="text"
                      value={plansForm.resellerDescription}
                      onChange={(e) => setPlansForm(prev => ({ ...prev, resellerDescription: e.target.value }))}
                      className={`w-full px-3 py-2 text-xs rounded-xl border ${inputBg}`}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase mb-1">Plan Perks / Features (1 per line)</label>
                    <textarea
                      rows={5}
                      value={plansForm.resellerFeaturesText}
                      onChange={(e) => setPlansForm(prev => ({ ...prev, resellerFeaturesText: e.target.value }))}
                      className={`w-full p-3 text-xs rounded-xl border font-mono ${inputBg}`}
                    />
                  </div>
                </div>

              </div>

              {/* Action Save Button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveAllInOnePlan}
                  className="px-7 py-3 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 text-slate-950 font-black text-xs rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save & Sync All-in-One Pass Changes</span>
                </button>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 4C. VIDEO PREVIEWS (LIVE DEMO) MANAGER TAB           */}
          {/* ==================================================== */}
          {effectiveTab === 'previews' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black tracking-tight">Live Demo Video Previews Manager</h3>
                  <p className={`text-xs ${textMuted}`}>
                    Manage video cards shown under "Preview the Reels Before You Buy (LIVE DEMO)" on the homepage. Add direct video links (.mp4, stream links) so buyers can test actual video samples.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPreviewForm({
                      title: '',
                      category: 'AI Reels',
                      thumbnail: '',
                      videoUrl: '',
                      price: 99,
                      bundleId: '',
                      quality: '1080p FHD',
                      watermark: 'No Watermark'
                    });
                    setIsAddPreviewModalOpen(true);
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 text-slate-950 font-black text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> + Add Video Demo Card
                </button>
              </div>

              {/* Previews Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {(previewVideos || []).map((item) => (
                  <div key={item.id} className={`p-3.5 rounded-2xl border shadow-sm flex flex-col justify-between ${bgCard}`}>
                    
                    <div className="space-y-3">
                      {/* 9:16 Video Preview / Thumbnail */}
                      <div className="relative aspect-[9/16] rounded-xl overflow-hidden bg-slate-950 border border-slate-800 group">
                        <img
                          src={item.thumbnail || '/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg'}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = '/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg';
                          }}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-between p-2.5 text-white">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-slate-950">
                              {item.category || 'AI Reels'}
                            </span>
                            {item.videoUrl ? (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/80 text-white flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                MP4 Video
                              </span>
                            ) : (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-300">
                                Image Only
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => setTestPlayingVideo(item)}
                            className="w-10 h-10 rounded-full bg-white/95 text-orange-600 shadow-xl flex items-center justify-center mx-auto hover:scale-110 active:scale-95 transition-all cursor-pointer"
                            title="Test Play Demo Video"
                          >
                            <Play className="w-4 h-4 fill-orange-600 ml-0.5" />
                          </button>

                          <div className="flex items-center justify-between text-[10px] text-slate-300 font-bold">
                            <span>{item.quality || '1080p FHD'}</span>
                            <span className="text-amber-300 font-black">₹{item.price || 99}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold text-xs line-clamp-2 leading-snug">{item.title}</h4>
                        {item.videoUrl ? (
                          <div className={`text-[10px] ${textMuted} truncate mt-1 font-mono`}>
                            URL: {item.videoUrl}
                          </div>
                        ) : (
                          <div className="text-[10px] text-amber-400 font-semibold mt-1">
                            ⚠️ No video URL set (shows thumbnail only)
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-slate-800/60 mt-3">
                      <button
                        type="button"
                        onClick={() => setEditingPreview(item)}
                        className="flex-1 py-1.5 rounded-lg bg-teal-500/10 text-teal-400 hover:bg-teal-500 hover:text-slate-950 text-xs font-bold transition-all flex items-center justify-center gap-1 border border-teal-500/20 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Video</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePreview(item.id)}
                        className="py-1.5 px-2.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white text-xs font-bold transition-all border border-red-500/20 cursor-pointer"
                        title="Delete Video Card"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 5. RATINGS & CUSTOMER REVIEWS TAB                    */}
          {/* ==================================================== */}
          {effectiveTab === 'reviews' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <h3 className="text-lg font-black tracking-tight">Customer Testimonials & Ratings</h3>
                  <p className={`text-xs ${textMuted}`}>
                    Add, edit, or delete customer reviews. Changes display live on the website homepage!
                  </p>
                </div>

                <button
                  onClick={() => setIsAddReviewModalOpen(true)}
                  className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> + Add Customer Review
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className={`p-5 rounded-3xl border shadow-sm flex flex-col justify-between space-y-4 ${bgCard}`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-teal-500/20 text-teal-400 font-black text-sm flex items-center justify-center border border-teal-500/30">
                            {rev.name ? rev.name.charAt(0).toUpperCase() : 'U'}
                          </div>
                          <div>
                            <h4 className="font-bold text-sm flex items-center gap-1">
                              {rev.name}
                              {rev.verified && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                            </h4>
                            <p className={`text-[11px] ${textMuted}`}>
                              {rev.handle ? `${rev.handle} • ` : ''}{rev.followers || rev.role || 'Content Creator'}
                            </p>
                            {rev.metric && (
                              <span className="inline-block mt-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                                {rev.metric}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex text-amber-400">
                          {[...Array(Number(rev.rating) || 5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                          ))}
                        </div>
                      </div>

                      <h5 className="font-extrabold text-xs">
                        "{rev.title}"
                      </h5>

                      <p className={`text-xs ${textMuted} leading-relaxed`}>
                        {rev.comment}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-[10px] text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded font-bold border border-teal-500/20">
                        {rev.purchasedItem || 'Verified Buyer'}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingReview({ ...rev })}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-teal-500/15 text-teal-400 hover:bg-teal-500 hover:text-slate-950 border border-teal-500/30 transition-all"
                          title="Edit Review"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete review from "${rev.name}"?`)) {
                              deleteReview(rev.id);
                              showNotification('Review deleted.');
                            }
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 border border-red-500/20 transition-all"
                          title="Delete Review"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 6. COUPONS & OFFERS TAB                              */}
          {/* ==================================================== */}
          {effectiveTab === 'coupons' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <h3 className="text-lg font-black tracking-tight">Discount Coupons & Offers</h3>
                  <p className={`text-xs ${textMuted}`}>
                    Create discount codes that buyers can apply in Cart or Checkout.
                  </p>
                </div>

                <button
                  onClick={() => setIsAddCouponModalOpen(true)}
                  className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> + Create Coupon Code
                </button>
              </div>

              <div className={`rounded-3xl border shadow-sm overflow-hidden ${bgCard}`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className={`font-black uppercase border-b ${isDark ? 'bg-[#0f172a] text-slate-300 border-slate-800' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                      <tr>
                        <th className="p-4">Coupon Code</th>
                        <th className="p-4">Discount</th>
                        <th className="p-4">Min Spend</th>
                        <th className="p-4">Description</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y ${isDark ? 'divide-slate-800/80 text-slate-300' : 'divide-slate-100 text-slate-700'}`}>
                      {coupons.map((c) => (
                        <tr key={c.id} className={hoverRow}>
                          <td className="p-4 whitespace-nowrap">
                            <span className="font-mono font-black text-sm px-2.5 py-1 rounded-lg border bg-slate-800/40 border-slate-700 text-teal-400">
                              {c.code}
                            </span>
                          </td>
                          <td className="p-4 font-black text-emerald-400 text-sm whitespace-nowrap">
                            {c.discountPercent}% OFF
                          </td>
                          <td className="p-4 font-bold whitespace-nowrap">
                            {storeConfig.currencySymbol}{c.minAmount || 0}
                          </td>
                          <td className={`p-4 ${textMuted}`}>
                            {c.description || 'Special Discount'}
                          </td>
                          <td className="p-4 whitespace-nowrap">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                              c.isActive ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}>
                              {c.isActive ? 'Active' : 'Disabled'}
                            </span>
                          </td>
                          <td className="p-4 text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => setEditingCoupon({ ...c })}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs bg-teal-500/15 text-teal-400 hover:bg-teal-500 hover:text-slate-950 border border-teal-500/30 transition-all shadow-sm"
                                title="Edit Coupon"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => {
                                  if (window.confirm(`Delete coupon "${c.code}"?`)) {
                                    deleteCoupon(c.id);
                                    showNotification('Coupon removed.');
                                  }
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-bold text-xs bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/20 transition-all"
                                title="Delete Coupon"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 7. FLASH SALE BANNER TAB                             */}
          {/* ==================================================== */}
          {effectiveTab === 'banner' && (
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-6 max-w-3xl ${bgCard}`}>
              <div className="pb-3 border-b border-slate-800">
                <h3 className="font-black text-base">Top Flash Sale Announcement Banner</h3>
                <p className={`text-xs ${textMuted}`}>
                  Live announcement bar rendered across the top of your entire website.
                </p>
              </div>

              {/* Live Preview */}
              <div>
                <label className="block text-xs font-extrabold uppercase mb-2">Live Storefront Preview</label>
                <div 
                  className="py-2.5 px-4 rounded-2xl text-center text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 border border-white/10"
                  style={{ backgroundColor: bannerForm.bannerBg, color: bannerForm.bannerTextCol }}
                >
                  <span>{bannerForm.announcementText || 'Flash Sale Announcement'}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Banner Announcement Text</label>
                  <input
                    type="text"
                    value={bannerForm.announcementText}
                    onChange={(e) => setBannerForm(prev => ({ ...prev, announcementText: e.target.value }))}
                    placeholder="⚡ FLASH SALE: FLAT 85% OFF TODAY | USE CODE: DIZO85"
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase mb-1">Background Color</label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="color"
                        value={bannerForm.bannerBg}
                        onChange={(e) => setBannerForm(prev => ({ ...prev, bannerBg: e.target.value }))}
                        className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={bannerForm.bannerBg}
                        onChange={(e) => setBannerForm(prev => ({ ...prev, bannerBg: e.target.value }))}
                        className={`flex-1 px-3 py-2 text-xs rounded-xl border font-mono ${inputBg}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase mb-1">Text Color</label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="color"
                        value={bannerForm.bannerTextCol}
                        onChange={(e) => setBannerForm(prev => ({ ...prev, bannerTextCol: e.target.value }))}
                        className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                      />
                      <input
                        type="text"
                        value={bannerForm.bannerTextCol}
                        onChange={(e) => setBannerForm(prev => ({ ...prev, bannerTextCol: e.target.value }))}
                        className={`flex-1 px-3 py-2 text-xs rounded-xl border font-mono ${inputBg}`}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={bannerForm.isBannerActive}
                      onChange={(e) => setBannerForm(prev => ({ ...prev, isBannerActive: e.target.checked }))}
                      className="w-4 h-4 text-teal-500 rounded"
                    />
                    <span>Enable Announcement Banner on Live Store</span>
                  </label>
                </div>

                <button
                  type="button"
                  onClick={handleSaveAllSettings}
                  className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Announcement Banner</span>
                </button>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 8. STORE BRANDING & APPEARANCE TAB                   */}
          {/* ==================================================== */}
          {effectiveTab === 'appearance' && (
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-6 max-w-3xl ${bgCard}`}>
              <div className="pb-3 border-b border-slate-800">
                <h3 className="font-black text-base">Store Identity & Visual Appearance</h3>
                <p className={`text-xs ${textMuted}`}>
                  Customize website name, slogan, brand logo, and primary theme colors.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Store Name</label>
                  <input
                    type="text"
                    value={appearanceForm.storeName}
                    onChange={(e) => setAppearanceForm(prev => ({ ...prev, storeName: e.target.value }))}
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Store Tagline / Slogan</label>
                  <input
                    type="text"
                    value={appearanceForm.storeTagline}
                    onChange={(e) => setAppearanceForm(prev => ({ ...prev, storeTagline: e.target.value }))}
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Brand Logo Image URL</label>
                  <input
                    type="text"
                    value={appearanceForm.logoUrl}
                    onChange={(e) => setAppearanceForm(prev => ({ ...prev, logoUrl: e.target.value }))}
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-mono text-[11px] focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                </div>

                {/* Color Palettes Presets */}
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-2">Primary Brand Theme Accent</label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {[
                      { name: 'Mint Glow', hex: '#a1e3d8' },
                      { name: 'Sunset Orange', hex: '#f97316' },
                      { name: 'Royal Purple', hex: '#8b5cf6' },
                      { name: 'Cyber Blue', hex: '#06b6d4' },
                      { name: 'Emerald Green', hex: '#10b981' },
                    ].map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => setAppearanceForm(prev => ({ ...prev, primaryColor: c.hex }))}
                        className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-2 ${
                          appearanceForm.primaryColor === c.hex 
                            ? 'border-teal-400 bg-teal-500/10 font-black' 
                            : isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        <span className="w-6 h-6 rounded-full shadow-md" style={{ backgroundColor: c.hex }} />
                        <span className="text-[11px]">{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleSaveAllSettings}
                    className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Store Branding</span>
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 9. GATEWAYS & WHATSAPP SETTINGS TAB                  */}
          {/* ==================================================== */}
          {effectiveTab === 'settings' && (
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-6 max-w-3xl ${bgCard}`}>
              <div className="pb-3 border-b border-slate-800">
                <h3 className="font-black text-base">Payment Gateways & WhatsApp Direct Order Config</h3>
                <p className={`text-xs ${textMuted}`}>
                  Configure official WhatsApp number for order activation, UPI ID, and gateway API keys.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">
                    WhatsApp Helpline (10-Digit Mobile)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.whatsappNumber || '7895768118'}
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-mono font-bold ${inputBg}`}
                  />
                  <span className={`text-[10px] ${textMuted}`}>All "Order on WhatsApp" buttons message this number</span>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Support Email</label>
                  <input
                    type="email"
                    value={settingsForm.supportEmail || 'dizozet.org@gmail.com'}
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, supportEmail: e.target.value }))}
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Store UPI ID</label>
                  <input
                    type="text"
                    value={settingsForm.upiId || '7895768118@ptsbi'}
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, upiId: e.target.value }))}
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-mono ${inputBg}`}
                  />
                  <span className={`text-[10px] ${textMuted}`}>Dynamic QR codes generate using this VPA ID</span>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Currency Symbol</label>
                  <input
                    type="text"
                    value={settingsForm.currencySymbol || '₹'}
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, currencySymbol: e.target.value }))}
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Cashfree App ID</label>
                  <input
                    type="text"
                    value={settingsForm.cashfreeAppId || '1495948439669a2ddbdd5af37fc8495941'}
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, cashfreeAppId: e.target.value }))}
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-mono text-[11px] ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Razorpay Key ID (Optional)</label>
                  <input
                    type="text"
                    value={settingsForm.razorpayKeyId || ''}
                    onChange={(e) => setSettingsForm(prev => ({ ...prev, razorpayKeyId: e.target.value }))}
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border font-mono text-[11px] ${inputBg}`}
                  />
                </div>

              </div>

              {/* Telegram Bot Order Alerts Card */}
              <div className={`p-6 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'} space-y-4`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-500 flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black">Telegram Bot Order Notifications</h4>
                      <p className={`text-[11px] ${textMuted}`}>Get instant alerts on Telegram with full customer & product details on every purchase</p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settingsForm.isTelegramNotificationActive !== false}
                      onChange={(e) => setSettingsForm(prev => ({ ...prev, isTelegramNotificationActive: e.target.checked }))}
                      className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500"
                    />
                    <span>Enable Telegram Alerts</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase mb-1">Telegram Bot Token</label>
                    <input
                      type="text"
                      placeholder="e.g. 7891234567:ABCdefGHIjklMNOpqr..."
                      value={settingsForm.telegramBotToken || ''}
                      onChange={(e) => setSettingsForm(prev => ({ ...prev, telegramBotToken: e.target.value }))}
                      className={`w-full px-4 py-2.5 text-xs rounded-xl border font-mono text-[11px] ${inputBg}`}
                    />
                    <span className={`text-[10px] ${textMuted}`}>Obtained from @BotFather on Telegram</span>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase mb-1">Telegram Chat ID</label>
                    <input
                      type="text"
                      placeholder="e.g. 123456789 or -100123456789"
                      value={settingsForm.telegramChatId || ''}
                      onChange={(e) => setSettingsForm(prev => ({ ...prev, telegramChatId: e.target.value }))}
                      className={`w-full px-4 py-2.5 text-xs rounded-xl border font-mono text-[11px] ${inputBg}`}
                    />
                    <span className={`text-[10px] ${textMuted}`}>Your personal Chat ID or Channel ID (from @userinfobot)</span>
                  </div>
                </div>

                {/* Quick Setup Instructions & Test Button */}
                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={testingTelegram}
                      onClick={handleTestTelegramNotification}
                      className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 active:scale-95 disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{testingTelegram ? 'Sending Test...' : 'Send Test Notification'}</span>
                    </button>
                    {telegramTestStatus && (
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {telegramTestStatus}
                      </span>
                    )}
                  </div>
                </div>

                {/* 4-Step Guide inside Admin UI */}
                <div className={`p-3.5 rounded-xl text-xs space-y-1.5 ${isDark ? 'bg-slate-950/70 text-slate-300' : 'bg-white text-slate-600'} border border-slate-200 dark:border-slate-800`}>
                  <p className="font-extrabold text-sky-500">📖 2-Minute Telegram Bot Setup Guide:</p>
                  <p>1. Telegram open karein aur <strong>@BotFather</strong> search karke <code>/newbot</code> command send karein.</p>
                  <p>2. Bot ka naam choose karein. BotFather aapko ek <strong>HTTP API Token</strong> dega, usko upar <strong>Bot Token</strong> me daalein.</p>
                  <p>3. Telegram par <strong>@userinfobot</strong> ko start karein, ye aapko aapka <strong>Id</strong> (Chat ID) bata dega. Usko <strong>Chat ID</strong> me daalein.</p>
                  <p>4. Apne banaye hue Bot ko Telegram me open karke <strong>Start</strong> button dabayein, fir <strong>Send Test Notification</strong> par click karein!</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase mb-1">Guarantee & Warranty Policy Text</label>
                <textarea
                  rows={2}
                  value={settingsForm.guaranteeText || ''}
                  onChange={(e) => setSettingsForm(prev => ({ ...prev, guaranteeText: e.target.value }))}
                  className={`w-full px-4 py-2.5 text-xs rounded-xl border ${inputBg}`}
                />
              </div>

              <button
                type="button"
                onClick={handleSaveAllSettings}
                className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Payment & WhatsApp Gateway Settings</span>
              </button>

            </div>
          )}

          {/* ==================================================== */}
          {/* 10. WEBSITE HEALTH, SEO & SYSTEM DIAGNOSTICS TAB   */}
          {/* ==================================================== */}
          {effectiveTab === 'diagnostics' && (
            <div className="space-y-6 max-w-6xl">
              
              {/* Diagnostics Header Card */}
              <div className={`p-6 sm:p-8 rounded-3xl border shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${bgCard}`}>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-black uppercase text-teal-400 tracking-wider">
                      Website Diagnostics & Control
                    </span>
                  </div>
                  <h2 className="text-2xl font-black tracking-tight">
                    Dizozet System Health & SEO Inspector
                  </h2>
                  <p className={`text-xs ${textMuted} mt-0.5`}>
                    Live real-time monitoring of dizozet.shop, Cashfree API, Telegram Bot (@Dizozet_bot), Firestore Cloud DB, and Search Engine indexation.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={checkingHealth}
                    onClick={handleCheckHealth}
                    className="px-4 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-2 active:scale-95 disabled:opacity-50"
                  >
                    <Activity className={`w-4 h-4 ${checkingHealth ? 'animate-spin' : ''}`} />
                    <span>{checkingHealth ? 'Testing APIs...' : 'Run Live Healthcheck'}</span>
                  </button>

                  <a
                    href="https://www.dizozet.shop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 rounded-xl border border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 font-bold text-xs transition-all flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Live Store</span>
                  </a>
                </div>
              </div>

              {/* 6 Core Architecture Health Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {/* 1. Live Webstore */}
                <div className={`p-5 rounded-3xl border shadow-sm space-y-3 ${bgCard}`}>
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                      <Globe className="w-5 h-5" />
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase border border-emerald-500/20">
                      Live Production
                    </span>
                  </div>
                  <div>
                    <h4 className="font-black text-sm">dizozet.shop</h4>
                    <p className={`text-[11px] ${textMuted}`}>Primary domain & Vercel edge deployment</p>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400">Response Code:</span>
                    <span className="text-emerald-400 font-mono">200 OK</span>
                  </div>
                </div>

                {/* 2. Cashfree Payment Gateway */}
                <div className={`p-5 rounded-3xl border shadow-sm space-y-3 ${bgCard}`}>
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-[10px] font-black uppercase border border-teal-500/20">
                      Production Active
                    </span>
                  </div>
                  <div>
                    <h4 className="font-black text-sm">Cashfree Payments</h4>
                    <p className={`text-[11px] font-mono ${textMuted} truncate`}>
                      App ID: {storeConfig.cashfreeAppId ? `${storeConfig.cashfreeAppId.slice(0, 16)}...` : 'Connected'}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400">Gateway Mode:</span>
                    <span className="text-teal-400">UPI + Cards Active</span>
                  </div>
                </div>

                {/* 3. Telegram Order Alerts */}
                <div className={`p-5 rounded-3xl border shadow-sm space-y-3 ${bgCard}`}>
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
                      <Bot className="w-5 h-5" />
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 text-[10px] font-black uppercase border border-sky-500/20">
                      @Dizozet_bot
                    </span>
                  </div>
                  <div>
                    <h4 className="font-black text-sm">Instant Order Bot</h4>
                    <p className={`text-[11px] font-mono ${textMuted}`}>
                      Chat ID: {storeConfig.telegramChatId || '8920791434'}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={testingTelegram}
                      onClick={handleTestTelegramNotification}
                      className="text-xs font-black text-sky-400 hover:text-sky-300 flex items-center gap-1"
                    >
                      <Send className="w-3 h-3" />
                      <span>{testingTelegram ? 'Testing...' : 'Test Bot Ping →'}</span>
                    </button>
                    {telegramTestStatus && (
                      <span className="text-[10px] text-emerald-400 font-bold truncate max-w-[120px]">
                        {telegramTestStatus.includes('Success') ? 'Delivered!' : 'Sent'}
                      </span>
                    )}
                  </div>
                </div>

                {/* 4. Firebase Firestore */}
                <div className={`p-5 rounded-3xl border shadow-sm space-y-3 ${bgCard}`}>
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                      <Server className="w-5 h-5" />
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-black uppercase border border-amber-500/20">
                      Cloud Firestore
                    </span>
                  </div>
                  <div>
                    <h4 className="font-black text-sm">dizozet-store</h4>
                    <p className={`text-[11px] ${textMuted}`}>Live Realtime Collections</p>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400">Sync Engine:</span>
                    <button 
                      type="button" 
                      onClick={handleSyncWithCloud} 
                      disabled={syncingCloud} 
                      className="text-amber-400 hover:underline flex items-center gap-1"
                    >
                      <RefreshCw className={`w-3 h-3 ${syncingCloud ? 'animate-spin' : ''}`} />
                      <span>Sync Now</span>
                    </button>
                  </div>
                </div>

                {/* 5. Google Search Console */}
                <div className={`p-5 rounded-3xl border shadow-sm space-y-3 ${bgCard}`}>
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
                      <Search className="w-5 h-5" />
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase border border-blue-500/20">
                      GSC Verified
                    </span>
                  </div>
                  <div>
                    <h4 className="font-black text-sm">Google Search Console</h4>
                    <p className={`text-[10px] font-mono ${textMuted}`}>google30318e716e172c2d</p>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                    <a
                      href="https://www.google.com/search?q=site:dizozet.shop"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <span>Check Index</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href="https://search.google.com/search-console"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white"
                    >
                      Open GSC →
                    </a>
                  </div>
                </div>

                {/* 6. Bing Webmaster Tools */}
                <div className={`p-5 rounded-3xl border shadow-sm space-y-3 ${bgCard}`}>
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-400 text-[10px] font-black uppercase border border-teal-500/20">
                      Bing & Copilot
                    </span>
                  </div>
                  <div>
                    <h4 className="font-black text-sm">Bing Webmaster Tools</h4>
                    <p className={`text-[10px] font-mono ${textMuted}`}>A829D51CDF31FE06D93E0ED6ABC9939C</p>
                  </div>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400">Bing & AI Search:</span>
                    <a
                      href="https://www.bing.com/webmasters"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-400 hover:underline flex items-center gap-1"
                    >
                      <span>Open Bing</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

              </div>

              {/* Real-time Healthcheck Console */}
              {healthStatus && (
                <div className={`p-6 rounded-3xl border shadow-sm space-y-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${healthStatus.ok ? 'bg-emerald-400' : 'bg-red-400'} animate-pulse`} />
                      <h4 className="text-xs font-black uppercase tracking-wider">
                        Live API Health Response ({healthStatus.latency}ms latency)
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">Checked at {healthStatus.checkedAt}</span>
                  </div>
                  <pre className={`p-4 rounded-2xl font-mono text-xs overflow-x-auto ${isDark ? 'bg-slate-950 text-emerald-400' : 'bg-slate-900 text-emerald-300'}`}>
                    {JSON.stringify(healthStatus.data || { error: healthStatus.error }, null, 2)}
                  </pre>
                </div>
              )}

              {/* Essential Website Endpoints & Sitemap Links */}
              <div className={`p-6 rounded-3xl border shadow-sm space-y-4 ${bgCard}`}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <h3 className="font-black text-sm uppercase tracking-wide">Live Store Endpoints & XML Sitemap</h3>
                    <p className={`text-[11px] ${textMuted}`}>Publicly accessible URLs powering your storefront</p>
                  </div>
                  <span className="text-xs font-mono text-teal-400 font-bold">177+ Indexed URLs</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                  <a
                    href="https://www.dizozet.shop/sitemap.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-2xl border flex items-center justify-between transition-all ${
                      isDark ? 'border-slate-800 hover:bg-slate-800/40 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <span>/sitemap.xml (All bundles & pages)</span>
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </a>

                  <a
                    href="https://www.dizozet.shop/robots.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-2xl border flex items-center justify-between transition-all ${
                      isDark ? 'border-slate-800 hover:bg-slate-800/40 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <span>/robots.txt (Crawler directives)</span>
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </a>

                  <a
                    href="https://www.dizozet.shop/api/health"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-2xl border flex items-center justify-between transition-all ${
                      isDark ? 'border-slate-800 hover:bg-slate-800/40 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <span>/api/health (System status)</span>
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </a>

                  <a
                    href="https://www.dizozet.shop/product/reels-bundle/rb-2000-gta-6-viral-reels"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-2xl border flex items-center justify-between transition-all ${
                      isDark ? 'border-slate-800 hover:bg-slate-800/40 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <span>/product/reels-bundle/rb-2000-gta-6...</span>
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </a>
                </div>
              </div>

            </div>
          )}

          {/* ==================================================== */}
          {/* 11. SECURITY, MASTER PIN & BACKUP TAB               */}
          {/* ==================================================== */}
          {effectiveTab === 'security' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl">
              
              {/* Change Password Card */}
              <form onSubmit={handleChangePasswordSubmit} className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-4 ${bgCard}`}>
                <div className="pb-3 border-b border-slate-800 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
                    <Key className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-black text-base">Change Master Admin Password</h3>
                    <p className={`text-[11px] ${textMuted}`}>Protect unauthorized access to your portal.</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Current Password</label>
                  <div className="relative">
                    <input
                      type={showCurrentPwd ? 'text' : 'password'}
                      required
                      value={pwdForm.current}
                      onChange={(e) => setPwdForm(prev => ({ ...prev, current: e.target.value }))}
                      placeholder="Enter current password..."
                      className={`w-full pl-4 pr-10 py-2.5 text-xs rounded-xl border ${inputBg}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPwd(!showCurrentPwd)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                    >
                      {showCurrentPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">New Master Password</label>
                  <div className="relative">
                    <input
                      type={showNewPwd ? 'text' : 'password'}
                      required
                      value={pwdForm.newPwd}
                      onChange={(e) => setPwdForm(prev => ({ ...prev, newPwd: e.target.value }))}
                      placeholder="Enter new strong password..."
                      className={`w-full pl-4 pr-10 py-2.5 text-xs rounded-xl border ${inputBg}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPwd(!showNewPwd)}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                    >
                      {showNewPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    value={pwdForm.confirm}
                    onChange={(e) => setPwdForm(prev => ({ ...prev, confirm: e.target.value }))}
                    placeholder="Repeat new password..."
                    className={`w-full px-4 py-2.5 text-xs rounded-xl border ${inputBg}`}
                  />
                </div>

                {pwdError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold rounded-xl flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{pwdError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Key className="w-4 h-4" />
                  <span>Update Master Password</span>
                </button>
              </form>

              {/* Backup & Factory Reset Card */}
              <div className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-4 ${bgCard}`}>
                <div className="pb-3 border-b border-slate-800 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-black text-base">Store Data Backup & Restore</h3>
                    <p className={`text-[11px] ${textMuted}`}>Export full store state or restore from file.</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className={`p-4 rounded-2xl border flex items-center justify-between ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div>
                      <h4 className="font-black text-xs">Export Store JSON Backup</h4>
                      <p className={`text-[10px] ${textMuted}`}>Includes all 130+ bundles, orders, coupons, reviews.</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleDownloadBackup}
                      className="px-3.5 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download</span>
                    </button>
                  </div>

                  <div className={`p-4 rounded-2xl border flex items-center justify-between ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div>
                      <h4 className="font-black text-xs">Restore Store from Backup</h4>
                      <p className={`text-[10px] ${textMuted}`}>Upload previously saved .json backup file.</p>
                    </div>
                    <label className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-all flex items-center gap-1.5 shadow-sm">
                      <UploadCloud className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept=".json"
                        onChange={handleUploadBackup}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="p-4 rounded-2xl border border-red-500/30 bg-red-500/10 flex items-center justify-between">
                    <div>
                      <h4 className="font-black text-red-400 text-xs">Factory Reset Store</h4>
                      <p className="text-[10px] text-red-300">Resets back to original starter products & default password.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('WARNING: Are you sure you want to factory reset all store data?')) {
                          resetAllDataToDefault();
                          showNotification('All data reset to factory default.');
                        }
                      }}
                      className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm"
                    >
                      Reset All
                    </button>
                  </div>
                </div>

              </div>

            </div>
          )}

        </main>
      </div>

      {/* ==================================================== */}
      {/* MODAL: ADD PRODUCT / REELS / DIGITAL                 */}
      {/* ==================================================== */}
      {isAddProductModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
          <div className={`rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border p-4 sm:p-7 space-y-4 sm:space-y-5 animate-fadeIn ${bgCard}`}>
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-black text-lg">
                + Add New {productModalType === 'reels-bundle' ? 'Reels Bundle' : 'Digital Product'}
              </h3>
              <button
                onClick={() => setIsAddProductModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Type Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800">
              <button
                type="button"
                onClick={() => setProductModalType('reels-bundle')}
                className={`py-2 rounded-lg text-xs font-black flex items-center justify-center gap-2 transition-all ${
                  productModalType === 'reels-bundle' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Film className="w-4 h-4" /> Reels Bundle
              </button>
              <button
                type="button"
                onClick={() => setProductModalType('digital-product')}
                className={`py-2 rounded-lg text-xs font-black flex items-center justify-center gap-2 transition-all ${
                  productModalType === 'digital-product' ? 'bg-amber-600 text-white shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Download className="w-4 h-4" /> Digital Product
              </button>
            </div>

            <form onSubmit={handleSaveAddProduct} className="space-y-4 text-xs">
              
              <div>
                <label className="block font-extrabold uppercase mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={productForm.title}
                  onChange={(e) => setProductForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g. 5,000+ AI Avatar Viral Reels Bundle"
                  className={`w-full px-4 py-2.5 rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Category</label>
                  <input
                    type="text"
                    required
                    value={productForm.category}
                    onChange={(e) => setProductForm(prev => ({ ...prev, category: e.target.value }))}
                    className={`w-full px-4 py-2.5 rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-extrabold uppercase">Badge / Enticing Tag</label>
                    <span className="text-[10px] text-slate-400">Click preset or type</span>
                  </div>
                  <input
                    type="text"
                    value={productForm.badge}
                    onChange={(e) => setProductForm(prev => ({ ...prev, badge: e.target.value }))}
                    placeholder="e.g. BESTSELLER ⭐"
                    className={`w-full px-4 py-2.5 rounded-xl border font-bold focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {['BESTSELLER ⭐', 'HOT DEAL 🔥', '90% OFF ⚡', 'LIMITED VAULT 🏆', 'NEW RELEASE 🚀', 'VIRAL TRENDING 📈'].map(b => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setProductForm(prev => ({ ...prev, badge: b }))}
                        className="px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Rating (★ 1-5)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={productForm.rating}
                    onChange={(e) => setProductForm(prev => ({ ...prev, rating: e.target.value }))}
                    className={`w-full px-4 py-2.5 rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1">Review Count</label>
                  <input
                    type="number"
                    value={productForm.reviewCount}
                    onChange={(e) => setProductForm(prev => ({ ...prev, reviewCount: e.target.value }))}
                    className={`w-full px-4 py-2.5 rounded-xl border font-medium focus:outline-none focus:border-teal-500 ${inputBg}`}
                  />
                </div>
              </div>

              {/* Reels specifics */}
              {productModalType === 'reels-bundle' && (
                <div className={`p-4 rounded-2xl border space-y-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-extrabold uppercase mb-1">Reels Count</label>
                      <input
                        type="number"
                        value={productForm.reelCount}
                        onChange={(e) => setProductForm(prev => ({ ...prev, reelCount: e.target.value }))}
                        className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                      />
                    </div>
                    <div>
                      <label className="block font-extrabold uppercase mb-1">Personal Price (₹)</label>
                      <input
                        type="number"
                        value={productForm.personalPrice}
                        onChange={(e) => setProductForm(prev => ({ ...prev, personalPrice: e.target.value }))}
                        className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                      />
                    </div>
                    <div>
                      <label className="block font-extrabold uppercase mb-1">Reseller Price (₹)</label>
                      <input
                        type="number"
                        value={productForm.resellerPrice}
                        onChange={(e) => setProductForm(prev => ({ ...prev, resellerPrice: e.target.value }))}
                        className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                      />
                    </div>
                  </div>

                  {/* Multi-Folder Cloud Delivery Vault */}
                  <div className={`p-4 rounded-2xl border space-y-3 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                      <span className="font-black text-xs uppercase text-teal-400 flex items-center gap-1.5">
                        <Folder className="w-4 h-4" /> Multi-Folder & Delivery Assets
                      </span>
                      <span className="text-[10px] text-slate-400">Primary + Backup Mirror Folder</span>
                    </div>

                    {/* Primary Drive */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-extrabold uppercase text-[11px] text-emerald-400 flex items-center gap-1">
                          <FolderCheck className="w-3.5 h-3.5" /> 1. Primary Google Drive Link (Main Vault)
                        </label>
                        {productForm.googleDriveLink && (
                          <a
                            href={productForm.googleDriveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-400 hover:underline text-[10px] flex items-center gap-0.5"
                          >
                            Open Link <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <input
                        type="url"
                        placeholder="https://drive.google.com/drive/folders/..."
                        value={productForm.googleDriveLink}
                        onChange={(e) => setProductForm(prev => ({ ...prev, googleDriveLink: e.target.value }))}
                        className={`w-full px-3 py-2 rounded-xl border font-mono text-[11px] ${inputBg}`}
                      />
                    </div>

                    {/* Secondary Mirror Backup Folder */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-extrabold uppercase text-[11px] text-sky-400 flex items-center gap-1">
                          <Folder className="w-3.5 h-3.5" /> 2. Secondary / Backup Folder Link (Mirror)
                        </label>
                        {productForm.backupDriveLink && (
                          <a
                            href={productForm.backupDriveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sky-400 hover:underline text-[10px] flex items-center gap-0.5"
                          >
                            Open Backup <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <input
                        type="url"
                        placeholder="https://drive.google.com/... or Mega / Dropbox backup folder"
                        value={productForm.backupDriveLink || ''}
                        onChange={(e) => setProductForm(prev => ({ ...prev, backupDriveLink: e.target.value }))}
                        className={`w-full px-3 py-2 rounded-xl border font-mono text-[11px] ${inputBg}`}
                      />
                      <p className="text-[10px] text-slate-400 mt-0.5">Ensures 100% download uptime if primary link reaches Google quota limits</p>
                    </div>

                    {/* Bonus Folders Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block font-extrabold uppercase text-[11px] text-amber-400 mb-1">
                          🎵 Bonus Audio & SFX Assets Folder
                        </label>
                        <input
                          type="url"
                          placeholder="https://drive.google.com/..."
                          value={productForm.bonusAudioLink || ''}
                          onChange={(e) => setProductForm(prev => ({ ...prev, bonusAudioLink: e.target.value }))}
                          className={`w-full px-3 py-2 rounded-xl border font-mono text-[11px] ${inputBg}`}
                        />
                      </div>

                      <div>
                        <label className="block font-extrabold uppercase text-[11px] text-purple-400 mb-1">
                          🎨 Canva Editable Story/Reel Templates
                        </label>
                        <input
                          type="url"
                          placeholder="https://www.canva.com/design/..."
                          value={productForm.canvaTemplatesLink || ''}
                          onChange={(e) => setProductForm(prev => ({ ...prev, canvaTemplatesLink: e.target.value }))}
                          className={`w-full px-3 py-2 rounded-xl border font-mono text-[11px] ${inputBg}`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Enticing Features & Format Specifications */}
                  <div className={`p-4 rounded-2xl border space-y-3 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <span className="font-black text-xs uppercase text-amber-400 flex items-center gap-1.5 pb-1 border-b border-slate-800/80">
                      <Sparkles className="w-4 h-4" /> Enticing Features & Specifications
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block font-extrabold uppercase text-[11px] mb-1">Total File Size</label>
                        <input
                          type="text"
                          placeholder="e.g. 45 GB+ / 15K Files"
                          value={productForm.fileSize || '45 GB+'}
                          onChange={(e) => setProductForm(prev => ({ ...prev, fileSize: e.target.value }))}
                          className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                        />
                      </div>

                      <div>
                        <label className="block font-extrabold uppercase text-[11px] mb-1">Resolution / Ratio</label>
                        <input
                          type="text"
                          placeholder="e.g. 4K Ultra HD (9:16)"
                          value={productForm.resolution || '4K Ultra HD (9:16)'}
                          onChange={(e) => setProductForm(prev => ({ ...prev, resolution: e.target.value }))}
                          className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                        />
                      </div>

                      <div>
                        <label className="block font-extrabold uppercase text-[11px] mb-1">Video Format</label>
                        <input
                          type="text"
                          placeholder="e.g. MP4 (No Watermark)"
                          value={productForm.videoFormat || 'MP4 (No Watermark)'}
                          onChange={(e) => setProductForm(prev => ({ ...prev, videoFormat: e.target.value }))}
                          className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-extrabold uppercase text-[11px] mb-1">
                        Bonus Highlights (One item per line)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="100% Watermark Free Videos&#10;Trending Audio & Beats Synced&#10;Viral Hooks & Captions Bank PDF&#10;Full Resell Rights (MRR License)&#10;Lifetime Cloud Access & Auto Updates"
                        value={Array.isArray(productForm.bonusFeatures) ? productForm.bonusFeatures.join('\n') : (productForm.bonusFeatures || '')}
                        onChange={(e) => {
                          const lines = e.target.value.split('\n');
                          setProductForm(prev => ({ ...prev, bonusFeatures: lines }));
                        }}
                        className={`w-full px-3 py-2 rounded-xl border font-medium ${inputBg}`}
                      />
                    </div>
                  </div>

                  {/* Live WhatsApp Customer Delivery Message Preview */}
                  <div className={`p-4 rounded-2xl border space-y-2 border-emerald-500/20 ${isDark ? 'bg-emerald-950/20' : 'bg-emerald-50/50'}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-black text-xs uppercase text-emerald-400 flex items-center gap-1.5">
                        <MessageCircle className="w-4 h-4" /> Live WhatsApp Fulfillment Message
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const text = `🎉 *Dizozet Order Delivery*\n\n📦 *Bundle:* ${productForm.title || 'Reels Bundle'}\n📂 *Primary Drive:* ${productForm.googleDriveLink || 'https://drive.google.com'}\n${productForm.backupDriveLink ? `🗂️ *Backup Folder:* ${productForm.backupDriveLink}\n` : ''}${productForm.bonusAudioLink ? `🎵 *Bonus Audio:* ${productForm.bonusAudioLink}\n` : ''}${productForm.canvaTemplatesLink ? `🎨 *Canva Templates:* ${productForm.canvaTemplatesLink}\n` : ''}\n🚀 Support WhatsApp: +91 7895768118`;
                          navigator.clipboard.writeText(text);
                          showNotification('Sample WhatsApp delivery text copied to clipboard!');
                        }}
                        className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 hover:underline"
                      >
                        <Copy className="w-3 h-3" /> Copy Message
                      </button>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] text-slate-300 font-mono space-y-1 select-all">
                      <div>🎉 <strong>Dizozet Order Delivery</strong></div>
                      <div>📦 <strong>Bundle:</strong> {productForm.title || 'Reels Bundle'}</div>
                      <div className="text-teal-400 truncate">📂 <strong>Primary Drive:</strong> {productForm.googleDriveLink || 'https://drive.google.com'}</div>
                      {productForm.backupDriveLink && (
                        <div className="text-sky-400 truncate">🗂️ <strong>Backup Folder:</strong> {productForm.backupDriveLink}</div>
                      )}
                      {productForm.bonusAudioLink && (
                        <div className="text-amber-400 truncate">🎵 <strong>Bonus Audio:</strong> {productForm.bonusAudioLink}</div>
                      )}
                      {productForm.canvaTemplatesLink && (
                        <div className="text-purple-400 truncate">🎨 <strong>Canva Templates:</strong> {productForm.canvaTemplatesLink}</div>
                      )}
                      <div className="text-slate-400 pt-1">🚀 Support WhatsApp: +91 7895768118</div>
                    </div>
                  </div>

                </div>
              )}

              {/* Digital Product specifics */}
              {productModalType === 'digital-product' && (
                <div className={`p-4 rounded-2xl border grid grid-cols-2 gap-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div>
                    <label className="block font-extrabold uppercase mb-1">Price (₹)</label>
                    <input
                      type="number"
                      value={productForm.price}
                      onChange={(e) => setProductForm(prev => ({ ...prev, price: e.target.value }))}
                      className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                    />
                  </div>
                  <div>
                    <label className="block font-extrabold uppercase mb-1">Format</label>
                    <input
                      type="text"
                      value={productForm.format}
                      onChange={(e) => setProductForm(prev => ({ ...prev, format: e.target.value }))}
                      className={`w-full px-3 py-2 rounded-xl border ${inputBg}`}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-extrabold uppercase mb-1">Thumbnail Cover Image URL</label>
                <input
                  type="url"
                  required
                  value={productForm.thumbnail}
                  onChange={(e) => setProductForm(prev => ({ ...prev, thumbnail: e.target.value }))}
                  className={`w-full px-4 py-2.5 rounded-xl border font-mono text-[11px] ${inputBg}`}
                />
              </div>

              <div>
                <label className="block font-extrabold uppercase mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={productForm.shortDescription}
                  onChange={(e) => setProductForm(prev => ({ ...prev, shortDescription: e.target.value }))}
                  placeholder="Key highlight for buyers..."
                  className={`w-full px-4 py-2.5 rounded-xl border font-medium ${inputBg}`}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsAddProductModalOpen(false)}
                  className={`px-5 py-2.5 rounded-xl font-bold ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black rounded-xl shadow-md"
                >
                  Publish to Store
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: EDIT PRODUCT DETAILS                          */}
      {/* ==================================================== */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
          <div className={`rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border p-4 sm:p-7 space-y-4 sm:space-y-5 animate-fadeIn ${bgCard}`}>
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-black text-lg">
                Edit: {editingProduct.data.title}
              </h3>
              <button
                onClick={() => setEditingProduct(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditProduct} className="space-y-4 text-xs">
              
              <div>
                <label className="block font-extrabold uppercase mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={editingProduct.data.title || ''}
                  onChange={(e) => setEditingProduct(prev => ({
                    ...prev,
                    data: { ...prev.data, title: e.target.value }
                  }))}
                  className={`w-full px-4 py-2.5 rounded-xl border font-medium ${inputBg}`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Category</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.data.category || ''}
                    onChange={(e) => setEditingProduct(prev => ({
                      ...prev,
                      data: { ...prev.data, category: e.target.value }
                    }))}
                    className={`w-full px-4 py-2.5 rounded-xl border font-medium ${inputBg}`}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-extrabold uppercase">Badge / Enticing Tag</label>
                    <span className="text-[10px] text-slate-400">Click preset or type</span>
                  </div>
                  <input
                    type="text"
                    value={editingProduct.data.badge || ''}
                    onChange={(e) => setEditingProduct(prev => ({
                      ...prev,
                      data: { ...prev.data, badge: e.target.value }
                    }))}
                    placeholder="e.g. BESTSELLER ⭐"
                    className={`w-full px-4 py-2.5 rounded-xl border font-bold ${inputBg}`}
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {['BESTSELLER ⭐', 'HOT DEAL 🔥', '90% OFF ⚡', 'LIMITED VAULT 🏆', 'NEW RELEASE 🚀', 'VIRAL TRENDING 📈'].map(b => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setEditingProduct(prev => ({
                          ...prev,
                          data: { ...prev.data, badge: b }
                        }))}
                        className="px-2 py-0.5 rounded-lg text-[10px] font-extrabold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Rating (★)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={editingProduct.data.rating || 5.0}
                    onChange={(e) => setEditingProduct(prev => ({
                      ...prev,
                      data: { ...prev.data, rating: e.target.value }
                    }))}
                    className={`w-full px-4 py-2.5 rounded-xl border font-medium ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1">Reviews Count</label>
                  <input
                    type="number"
                    value={editingProduct.data.reviewCount || 100}
                    onChange={(e) => setEditingProduct(prev => ({
                      ...prev,
                      data: { ...prev.data, reviewCount: e.target.value }
                    }))}
                    className={`w-full px-4 py-2.5 rounded-xl border font-medium ${inputBg}`}
                  />
                </div>
              </div>

              {/* Reels specifics */}
              {editingProduct.type === 'reels-bundle' && (
                <div className={`p-4 rounded-2xl border space-y-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-extrabold uppercase mb-1">Reels Count</label>
                      <input
                        type="number"
                        value={editingProduct.data.reelCount || 1000}
                        onChange={(e) => setEditingProduct(prev => ({
                          ...prev,
                          data: { ...prev.data, reelCount: e.target.value }
                        }))}
                        className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                      />
                    </div>
                    <div>
                      <label className="block font-extrabold uppercase mb-1">Personal Price (₹)</label>
                      <input
                        type="number"
                        value={editingProduct.data.personalPrice || 99}
                        onChange={(e) => setEditingProduct(prev => ({
                          ...prev,
                          data: { ...prev.data, personalPrice: e.target.value }
                        }))}
                        className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                      />
                    </div>
                    <div>
                      <label className="block font-extrabold uppercase mb-1">Reseller Price (₹)</label>
                      <input
                        type="number"
                        value={editingProduct.data.resellerPrice || 199}
                        onChange={(e) => setEditingProduct(prev => ({
                          ...prev,
                          data: { ...prev.data, resellerPrice: e.target.value }
                        }))}
                        className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                      />
                    </div>
                  </div>

                  {/* Multi-Folder Cloud Delivery Vault */}
                  <div className={`p-4 rounded-2xl border space-y-3 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                      <span className="font-black text-xs uppercase text-teal-400 flex items-center gap-1.5">
                        <Folder className="w-4 h-4" /> Multi-Folder & Delivery Assets
                      </span>
                      <span className="text-[10px] text-slate-400">Primary + Backup Mirror Folder</span>
                    </div>

                    {/* Primary Drive */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-extrabold uppercase text-[11px] text-emerald-400 flex items-center gap-1">
                          <FolderCheck className="w-3.5 h-3.5" /> 1. Primary Google Drive Link (Main Vault)
                        </label>
                        {editingProduct.data.googleDriveLink && (
                          <a
                            href={editingProduct.data.googleDriveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-400 hover:underline text-[10px] flex items-center gap-0.5"
                          >
                            Open Link <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <input
                        type="url"
                        placeholder="https://drive.google.com/drive/folders/..."
                        value={editingProduct.data.googleDriveLink || ''}
                        onChange={(e) => setEditingProduct(prev => ({
                          ...prev,
                          data: { ...prev.data, googleDriveLink: e.target.value }
                        }))}
                        className={`w-full px-3 py-2 rounded-xl border font-mono text-[11px] ${inputBg}`}
                      />
                    </div>

                    {/* Secondary Mirror Backup Folder */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="font-extrabold uppercase text-[11px] text-sky-400 flex items-center gap-1">
                          <Folder className="w-3.5 h-3.5" /> 2. Secondary / Backup Folder Link (Mirror)
                        </label>
                        {editingProduct.data.backupDriveLink && (
                          <a
                            href={editingProduct.data.backupDriveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sky-400 hover:underline text-[10px] flex items-center gap-0.5"
                          >
                            Open Backup <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <input
                        type="url"
                        placeholder="https://drive.google.com/... or Mega / Dropbox backup folder"
                        value={editingProduct.data.backupDriveLink || ''}
                        onChange={(e) => setEditingProduct(prev => ({
                          ...prev,
                          data: { ...prev.data, backupDriveLink: e.target.value }
                        }))}
                        className={`w-full px-3 py-2 rounded-xl border font-mono text-[11px] ${inputBg}`}
                      />
                      <p className="text-[10px] text-slate-400 mt-0.5">Ensures 100% download uptime if primary link reaches Google quota limits</p>
                    </div>

                    {/* Bonus Folders Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block font-extrabold uppercase text-[11px] text-amber-400 mb-1">
                          🎵 Bonus Audio & SFX Assets Folder
                        </label>
                        <input
                          type="url"
                          placeholder="https://drive.google.com/..."
                          value={editingProduct.data.bonusAudioLink || ''}
                          onChange={(e) => setEditingProduct(prev => ({
                            ...prev,
                            data: { ...prev.data, bonusAudioLink: e.target.value }
                          }))}
                          className={`w-full px-3 py-2 rounded-xl border font-mono text-[11px] ${inputBg}`}
                        />
                      </div>

                      <div>
                        <label className="block font-extrabold uppercase text-[11px] text-purple-400 mb-1">
                          🎨 Canva Editable Story/Reel Templates
                        </label>
                        <input
                          type="url"
                          placeholder="https://www.canva.com/design/..."
                          value={editingProduct.data.canvaTemplatesLink || ''}
                          onChange={(e) => setEditingProduct(prev => ({
                            ...prev,
                            data: { ...prev.data, canvaTemplatesLink: e.target.value }
                          }))}
                          className={`w-full px-3 py-2 rounded-xl border font-mono text-[11px] ${inputBg}`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Enticing Features & Format Specifications */}
                  <div className={`p-4 rounded-2xl border space-y-3 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <span className="font-black text-xs uppercase text-amber-400 flex items-center gap-1.5 pb-1 border-b border-slate-800/80">
                      <Sparkles className="w-4 h-4" /> Enticing Features & Specifications
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block font-extrabold uppercase text-[11px] mb-1">Total File Size</label>
                        <input
                          type="text"
                          placeholder="e.g. 45 GB+ / 15K Files"
                          value={editingProduct.data.fileSize || '45 GB+'}
                          onChange={(e) => setEditingProduct(prev => ({
                            ...prev,
                            data: { ...prev.data, fileSize: e.target.value }
                          }))}
                          className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                        />
                      </div>

                      <div>
                        <label className="block font-extrabold uppercase text-[11px] mb-1">Resolution / Ratio</label>
                        <input
                          type="text"
                          placeholder="e.g. 4K Ultra HD (9:16)"
                          value={editingProduct.data.resolution || '4K Ultra HD (9:16)'}
                          onChange={(e) => setEditingProduct(prev => ({
                            ...prev,
                            data: { ...prev.data, resolution: e.target.value }
                          }))}
                          className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                        />
                      </div>

                      <div>
                        <label className="block font-extrabold uppercase text-[11px] mb-1">Video Format</label>
                        <input
                          type="text"
                          placeholder="e.g. MP4 (No Watermark)"
                          value={editingProduct.data.videoFormat || 'MP4 (No Watermark)'}
                          onChange={(e) => setEditingProduct(prev => ({
                            ...prev,
                            data: { ...prev.data, videoFormat: e.target.value }
                          }))}
                          className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-extrabold uppercase text-[11px] mb-1">
                        Bonus Highlights (One item per line)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="100% Watermark Free Videos&#10;Trending Audio & Beats Synced&#10;Viral Hooks & Captions Bank PDF&#10;Full Resell Rights (MRR License)&#10;Lifetime Cloud Access & Auto Updates"
                        value={Array.isArray(editingProduct.data.bonusFeatures) ? editingProduct.data.bonusFeatures.join('\n') : (editingProduct.data.bonusFeatures || '')}
                        onChange={(e) => {
                          const lines = e.target.value.split('\n');
                          setEditingProduct(prev => ({
                            ...prev,
                            data: { ...prev.data, bonusFeatures: lines }
                          }));
                        }}
                        className={`w-full px-3 py-2 rounded-xl border font-medium ${inputBg}`}
                      />
                    </div>
                  </div>

                  {/* Live WhatsApp Customer Delivery Message Preview */}
                  <div className={`p-4 rounded-2xl border space-y-2 border-emerald-500/20 ${isDark ? 'bg-emerald-950/20' : 'bg-emerald-50/50'}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-black text-xs uppercase text-emerald-400 flex items-center gap-1.5">
                        <MessageCircle className="w-4 h-4" /> Live WhatsApp Fulfillment Message
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const text = `🎉 *Dizozet Order Delivery*\n\n📦 *Bundle:* ${editingProduct.data.title || 'Reels Bundle'}\n📂 *Primary Drive:* ${editingProduct.data.googleDriveLink || 'https://drive.google.com'}\n${editingProduct.data.backupDriveLink ? `🗂️ *Backup Folder:* ${editingProduct.data.backupDriveLink}\n` : ''}${editingProduct.data.bonusAudioLink ? `🎵 *Bonus Audio:* ${editingProduct.data.bonusAudioLink}\n` : ''}${editingProduct.data.canvaTemplatesLink ? `🎨 *Canva Templates:* ${editingProduct.data.canvaTemplatesLink}\n` : ''}\n🚀 Support WhatsApp: +91 7895768118`;
                          navigator.clipboard.writeText(text);
                          showNotification('Sample WhatsApp delivery text copied to clipboard!');
                        }}
                        className="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 hover:underline"
                      >
                        <Copy className="w-3 h-3" /> Copy Message
                      </button>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-[11px] text-slate-300 font-mono space-y-1 select-all">
                      <div>🎉 <strong>Dizozet Order Delivery</strong></div>
                      <div>📦 <strong>Bundle:</strong> {editingProduct.data.title || 'Reels Bundle'}</div>
                      <div className="text-teal-400 truncate">📂 <strong>Primary Drive:</strong> {editingProduct.data.googleDriveLink || 'https://drive.google.com'}</div>
                      {editingProduct.data.backupDriveLink && (
                        <div className="text-sky-400 truncate">🗂️ <strong>Backup Folder:</strong> {editingProduct.data.backupDriveLink}</div>
                      )}
                      {editingProduct.data.bonusAudioLink && (
                        <div className="text-amber-400 truncate">🎵 <strong>Bonus Audio:</strong> {editingProduct.data.bonusAudioLink}</div>
                      )}
                      {editingProduct.data.canvaTemplatesLink && (
                        <div className="text-purple-400 truncate">🎨 <strong>Canva Templates:</strong> {editingProduct.data.canvaTemplatesLink}</div>
                      )}
                      <div className="text-slate-400 pt-1">🚀 Support WhatsApp: +91 7895768118</div>
                    </div>
                  </div>

                </div>
              )}

              {/* Subscriptions Plans builder */}
              {editingProduct.type === 'subscription' && editingProduct.data.plans && (
                <div className={`p-4 rounded-2xl border space-y-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="flex items-center justify-between">
                    <label className="font-extrabold uppercase">Pricing Duration Tiers</label>
                    <button
                      type="button"
                      onClick={() => setEditingProduct(prev => ({
                        ...prev,
                        data: {
                          ...prev.data,
                          plans: [...(prev.data.plans || []), { id: `p-${Date.now()}`, name: '3 Months Plan', price: 399, regularPrice: 799, duration: '90 Days', isPopular: false }]
                        }
                      }))}
                      className="text-teal-400 font-extrabold text-[11px] hover:underline"
                    >
                      + Add Plan
                    </button>
                  </div>

                  {editingProduct.data.plans.map((p, idx) => (
                    <div key={p.id || idx} className={`grid grid-cols-4 gap-2 items-center p-2.5 rounded-xl border ${isDark ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'}`}>
                      <input
                        type="text"
                        placeholder="Plan Name"
                        value={p.name}
                        onChange={(e) => {
                          const updated = [...editingProduct.data.plans];
                          updated[idx].name = e.target.value;
                          setEditingProduct(prev => ({
                            ...prev,
                            data: { ...prev.data, plans: updated }
                          }));
                        }}
                        className={`px-2 py-1 text-xs rounded border font-bold ${inputBg}`}
                      />
                      <input
                        type="number"
                        placeholder="Price ₹"
                        value={p.price}
                        onChange={(e) => {
                          const updated = [...editingProduct.data.plans];
                          updated[idx].price = Number(e.target.value);
                          setEditingProduct(prev => ({
                            ...prev,
                            data: { ...prev.data, plans: updated }
                          }));
                        }}
                        className={`px-2 py-1 text-xs rounded border font-bold ${inputBg}`}
                      />
                      <input
                        type="text"
                        placeholder="Duration"
                        value={p.duration}
                        onChange={(e) => {
                          const updated = [...editingProduct.data.plans];
                          updated[idx].duration = e.target.value;
                          setEditingProduct(prev => ({
                            ...prev,
                            data: { ...prev.data, plans: updated }
                          }));
                        }}
                        className={`px-2 py-1 text-xs rounded border ${inputBg}`}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (editingProduct.data.plans.length > 1) {
                            setEditingProduct(prev => ({
                              ...prev,
                              data: {
                                ...prev.data,
                                plans: prev.data.plans.filter((_, i) => i !== idx)
                              }
                            }));
                          }
                        }}
                        className="text-red-400 font-bold hover:underline text-[11px] text-right pr-2"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Digital specifics */}
              {editingProduct.type === 'digital-product' && (
                <div className={`p-4 rounded-2xl border grid grid-cols-2 gap-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div>
                    <label className="block font-extrabold uppercase mb-1">Price (₹)</label>
                    <input
                      type="number"
                      value={editingProduct.data.price || 99}
                      onChange={(e) => setEditingProduct(prev => ({
                        ...prev,
                        data: { ...prev.data, price: e.target.value }
                      }))}
                      className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                    />
                  </div>
                  <div>
                    <label className="block font-extrabold uppercase mb-1">Format</label>
                    <input
                      type="text"
                      value={editingProduct.data.format || ''}
                      onChange={(e) => setEditingProduct(prev => ({
                        ...prev,
                        data: { ...prev.data, format: e.target.value }
                      }))}
                      className={`w-full px-3 py-2 rounded-xl border ${inputBg}`}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-extrabold uppercase mb-1">Thumbnail Cover Image URL</label>
                <input
                  type="url"
                  required
                  value={editingProduct.data.thumbnail || ''}
                  onChange={(e) => setEditingProduct(prev => ({
                    ...prev,
                    data: { ...prev.data, thumbnail: e.target.value }
                  }))}
                  className={`w-full px-4 py-2.5 rounded-xl border font-mono text-[11px] ${inputBg}`}
                />
              </div>

              <div>
                <label className="block font-extrabold uppercase mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={editingProduct.data.shortDescription || ''}
                  onChange={(e) => setEditingProduct(prev => ({
                    ...prev,
                    data: { ...prev.data, shortDescription: e.target.value }
                  }))}
                  className={`w-full px-4 py-2.5 rounded-xl border font-medium ${inputBg}`}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className={`px-5 py-2.5 rounded-xl font-bold ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black rounded-xl shadow-md"
                >
                  Save Changes
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: VIEW ORDER DETAILS                            */}
      {/* ==================================================== */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
          <div className={`rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border p-4 sm:p-7 space-y-4 sm:space-y-5 animate-fadeIn text-xs ${bgCard}`}>
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="font-black text-base text-teal-400">
                  Order Details: {selectedOrderDetails.orderId}
                </h3>
                <span className={`text-[11px] ${textMuted}`}>
                  {new Date(selectedOrderDetails.date).toLocaleString()}
                </span>
              </div>
              <button
                onClick={() => setSelectedOrderDetails(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className={`p-4 rounded-2xl border space-y-2 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between pb-1 border-b border-slate-800">
                <h4 className="font-black text-xs uppercase text-teal-400">Channel & Customer Info</h4>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-500/15 text-teal-400 border border-teal-500/30">
                  <Building2 className="w-3 h-3" />
                  <span>{selectedOrderDetails.agency || 'Dizozet Store (Direct)'}</span>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 font-medium">
                <div>Client: <strong className="text-white">{selectedOrderDetails.customer?.name}</strong></div>
                <div>Phone: <strong className="text-white font-mono">{selectedOrderDetails.customer?.phone}</strong></div>
                <div className="col-span-2">Email: <strong className="text-white">{selectedOrderDetails.customer?.email}</strong></div>
                <div className="col-span-2">City/State: <strong className="text-white">{selectedOrderDetails.customer?.city || 'India'}</strong></div>
                {selectedOrderDetails.notes && (
                  <div className="col-span-2 text-slate-300 font-normal bg-slate-950 p-2 rounded-xl border border-slate-800">
                    <strong className="text-amber-400">Notes:</strong> {selectedOrderDetails.notes}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-black text-xs uppercase text-teal-400">Purchased Items</h4>
              <div className="space-y-2">
                {(selectedOrderDetails.items || []).map((it, idx) => (
                  <div key={idx} className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                    <img
                      src={it.thumbnail}
                      alt={it.title}
                      className="w-12 h-12 rounded-lg object-cover bg-slate-900 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold truncate">{it.title}</h5>
                      <p className={`text-[10px] ${textMuted}`}>{it.planName || 'Instant Delivery'}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {it.googleDriveLink && (
                          <a href={it.googleDriveLink} target="_blank" rel="noopener noreferrer" className="text-teal-400 font-bold hover:underline text-[10px] flex items-center gap-0.5">
                            Primary Drive ↗
                          </a>
                        )}
                        {it.backupDriveLink && (
                          <a href={it.backupDriveLink} target="_blank" rel="noopener noreferrer" className="text-sky-400 font-bold hover:underline text-[10px] flex items-center gap-0.5">
                            Backup Folder ↗
                          </a>
                        )}
                        {it.bonusAudioLink && (
                          <a href={it.bonusAudioLink} target="_blank" rel="noopener noreferrer" className="text-amber-400 font-bold hover:underline text-[10px] flex items-center gap-0.5">
                            Bonus Audio ↗
                          </a>
                        )}
                        {it.canvaTemplatesLink && (
                          <a href={it.canvaTemplatesLink} target="_blank" rel="noopener noreferrer" className="text-purple-400 font-bold hover:underline text-[10px] flex items-center gap-0.5">
                            Canva Templates ↗
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="text-right font-black">
                      {storeConfig.currencySymbol}{it.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 p-3 rounded-2xl border border-slate-800 bg-slate-900/60 text-center">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Sale Price</span>
                <div className="text-sm font-black text-emerald-400 mt-0.5">
                  {storeConfig.currencySymbol}{selectedOrderDetails.total}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Cost (Laagat)</span>
                <div className="text-sm font-bold text-rose-400 mt-0.5">
                  {storeConfig.currencySymbol}{selectedOrderDetails.cost || 0}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Net Profit</span>
                <div className="text-sm font-black text-cyan-400 mt-0.5">
                  +{storeConfig.currencySymbol}{(selectedOrderDetails.total || 0) - (Number(selectedOrderDetails.cost) || 0)}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800">
              {selectedOrderDetails.customer?.phone && (
                <a
                  href={`https://wa.me/${selectedOrderDetails.customer.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `🎉 *Hi ${selectedOrderDetails.customer?.name || 'Customer'}, your Dizozet Order ${selectedOrderDetails.orderId} is Ready!*\n\n` +
                    (selectedOrderDetails.items || []).map(it => (
                      `📦 *${it.title}*\n📂 Primary Access: ${it.googleDriveLink || 'https://drive.google.com'}\n` +
                      (it.backupDriveLink ? `🗂️ Backup Folder: ${it.backupDriveLink}\n` : '') +
                      (it.bonusAudioLink ? `🎵 Bonus Audio: ${it.bonusAudioLink}\n` : '') +
                      (it.canvaTemplatesLink ? `🎨 Canva Templates: ${it.canvaTemplatesLink}\n` : '')
                    )).join('\n') +
                    `\n🚀 Thank you for choosing Dizozet! Support WhatsApp: +91 7895768118`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-center rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send WhatsApp Delivery</span>
                </a>
              )}
              <button
                onClick={() => setSelectedOrderDetails(null)}
                className={`px-5 py-2.5 rounded-xl font-bold ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: ADD / EDIT PREVIEW VIDEO                      */}
      {/* ==================================================== */}
      {(isAddPreviewModalOpen || editingPreview) && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
          <div className={`rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border p-4 sm:p-7 space-y-4 animate-fadeIn text-xs ${bgCard}`}>
            
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="font-black text-base flex items-center gap-2">
                <Video className="w-4 h-4 text-amber-400" />
                <span>{editingPreview ? 'Edit Live Demo Preview Video' : '+ Add Live Demo Preview Video'}</span>
              </h3>
              <button
                type="button"
                onClick={() => { setIsAddPreviewModalOpen(false); setEditingPreview(null); }}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={editingPreview ? handleSaveEditPreview : handleSaveAddPreview} className="space-y-3.5">
              
              <div>
                <label className="block font-extrabold uppercase mb-1">Bundle / Preview Title</label>
                <input
                  type="text"
                  required
                  value={editingPreview ? editingPreview.title : previewForm.title}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (editingPreview) setEditingPreview(prev => ({ ...prev, title: val }));
                    else setPreviewForm(prev => ({ ...prev, title: val }));
                  }}
                  placeholder="e.g. 1000+ Ulti Pulti Duniya AI Reverse Reels"
                  className={`w-full px-3.5 py-2.5 rounded-xl border font-bold ${inputBg}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Category / Tag</label>
                  <input
                    type="text"
                    value={editingPreview ? editingPreview.category : previewForm.category}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (editingPreview) setEditingPreview(prev => ({ ...prev, category: val }));
                      else setPreviewForm(prev => ({ ...prev, category: val }));
                    }}
                    placeholder="e.g. AI Reels, Gaming, Cartoon"
                    className={`w-full px-3.5 py-2.5 rounded-xl border ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1">Offer Price (₹)</label>
                  <input
                    type="number"
                    value={editingPreview ? editingPreview.price : previewForm.price}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (editingPreview) setEditingPreview(prev => ({ ...prev, price: val }));
                      else setPreviewForm(prev => ({ ...prev, price: val }));
                    }}
                    placeholder="99"
                    className={`w-full px-3.5 py-2.5 rounded-xl border font-bold ${inputBg}`}
                  />
                </div>
              </div>

              {/* Direct Playable Video URL */}
              <div>
                <label className="block font-extrabold uppercase mb-1 text-amber-400">
                  Direct Video URL (.mp4 or stream link)
                </label>
                <input
                  type="text"
                  value={editingPreview ? (editingPreview.videoUrl || '') : previewForm.videoUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (editingPreview) setEditingPreview(prev => ({ ...prev, videoUrl: val }));
                    else setPreviewForm(prev => ({ ...prev, videoUrl: val }));
                  }}
                  placeholder="https://.../video.mp4 or Google Drive direct video link"
                  className={`w-full px-3.5 py-2.5 rounded-xl border font-mono text-[11px] ${inputBg}`}
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Paste direct .mp4 link, Cloudinary, Drive streamable, or CDN video link. When buyers click on the homepage card, this video plays inside the 9:16 smartphone player.
                </span>
              </div>

              {/* Thumbnail Image URL */}
              <div>
                <label className="block font-extrabold uppercase mb-1">Thumbnail / Cover Image URL</label>
                <input
                  type="text"
                  value={editingPreview ? editingPreview.thumbnail : previewForm.thumbnail}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (editingPreview) setEditingPreview(prev => ({ ...prev, thumbnail: val }));
                    else setPreviewForm(prev => ({ ...prev, thumbnail: val }));
                  }}
                  placeholder="/images/... or https://..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border font-mono text-[11px] ${inputBg}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Quality Badge</label>
                  <input
                    type="text"
                    value={editingPreview ? (editingPreview.quality || '1080p FHD') : (previewForm.quality || '1080p FHD')}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (editingPreview) setEditingPreview(prev => ({ ...prev, quality: val }));
                      else setPreviewForm(prev => ({ ...prev, quality: val }));
                    }}
                    placeholder="1080p FHD or 4K Ultra HD"
                    className={`w-full px-3.5 py-2.5 rounded-xl border ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1">Watermark Tag</label>
                  <input
                    type="text"
                    value={editingPreview ? (editingPreview.watermark || 'No Watermark') : (previewForm.watermark || 'No Watermark')}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (editingPreview) setEditingPreview(prev => ({ ...prev, watermark: val }));
                      else setPreviewForm(prev => ({ ...prev, watermark: val }));
                    }}
                    placeholder="No Watermark"
                    className={`w-full px-3.5 py-2.5 rounded-xl border ${inputBg}`}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => { setIsAddPreviewModalOpen(false); setEditingPreview(null); }}
                  className={`px-4 py-2 rounded-xl font-bold ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 text-slate-950 font-black shadow-md flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{editingPreview ? 'Update Video' : 'Add Preview'}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: ADMIN TEST VIDEO PLAYER                       */}
      {/* ==================================================== */}
      {testPlayingVideo && (
        <div 
          onClick={() => setTestPlayingVideo(null)}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-3xl bg-slate-900 border border-amber-400/50 overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="p-3.5 px-4 bg-slate-950/90 border-b border-white/10 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-black uppercase tracking-wide text-amber-300">
                  Live Video Test • {testPlayingVideo.category || 'Demo'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTestPlayingVideo(null)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[9/16] max-h-[480px] bg-black flex items-center justify-center overflow-hidden">
              {testPlayingVideo.videoUrl ? (
                <video
                  src={testPlayingVideo.videoUrl}
                  autoPlay
                  loop
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-6 space-y-2">
                  <Video className="w-12 h-12 text-slate-600 mx-auto" />
                  <p className="text-xs text-slate-400 font-bold">No video URL has been provided for this item yet.</p>
                  <p className="text-[11px] text-amber-400">Click Edit to add a playable .mp4 link!</p>
                </div>
              )}
            </div>

            <div className="p-3 bg-slate-950/90 border-t border-white/10 text-white">
              <h4 className="font-bold text-xs truncate">{testPlayingVideo.title}</h4>
              <p className="text-[10px] text-slate-400 truncate font-mono mt-0.5">
                {testPlayingVideo.videoUrl || 'No video link'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: ADD / EDIT REVIEW                             */}
      {/* ==================================================== */}
      {(isAddReviewModalOpen || editingReview) && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
          <div className={`rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto shadow-2xl border p-4 sm:p-7 space-y-4 animate-fadeIn text-xs ${bgCard}`}>
            
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="font-black text-base">
                {editingReview ? 'Edit Customer Review' : '+ Add Customer Review'}
              </h3>
              <button
                onClick={() => { setIsAddReviewModalOpen(false); setEditingReview(null); }}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={editingReview ? handleSaveEditReview : handleSaveAddReview} className="space-y-3">
              <div>
                <label className="block font-extrabold uppercase mb-1">Customer / Creator Name</label>
                <input
                  type="text"
                  required
                  value={editingReview ? editingReview.name : reviewForm.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (editingReview) setEditingReview(prev => ({ ...prev, name: val }));
                    else setReviewForm(prev => ({ ...prev, name: val }));
                  }}
                  placeholder="e.g. Aryan Kapoor"
                  className={`w-full px-4 py-2 rounded-xl border ${inputBg}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Social Handle</label>
                  <input
                    type="text"
                    placeholder="e.g. @aryan.creatives"
                    value={editingReview ? (editingReview.handle || '') : (reviewForm.handle || '')}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (editingReview) setEditingReview(prev => ({ ...prev, handle: val }));
                      else setReviewForm(prev => ({ ...prev, handle: val }));
                    }}
                    className={`w-full px-3 py-2 rounded-xl border ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1">Followers / Audience</label>
                  <input
                    type="text"
                    placeholder="e.g. 145K Followers"
                    value={editingReview ? (editingReview.followers || '') : (reviewForm.followers || '')}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (editingReview) setEditingReview(prev => ({ ...prev, followers: val }));
                      else setReviewForm(prev => ({ ...prev, followers: val }));
                    }}
                    className={`w-full px-3 py-2 rounded-xl border ${inputBg}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Role / City</label>
                  <input
                    type="text"
                    value={editingReview ? (editingReview.role || '') : (reviewForm.role || '')}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (editingReview) setEditingReview(prev => ({ ...prev, role: val }));
                      else setReviewForm(prev => ({ ...prev, role: val }));
                    }}
                    placeholder="e.g. Content Creator, Delhi"
                    className={`w-full px-3 py-2 rounded-xl border ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1">Result / Growth Metric</label>
                  <input
                    type="text"
                    value={editingReview ? (editingReview.metric || '') : (reviewForm.metric || '')}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (editingReview) setEditingReview(prev => ({ ...prev, metric: val }));
                      else setReviewForm(prev => ({ ...prev, metric: val }));
                    }}
                    placeholder="e.g. +95K Followers in 30 Days"
                    className={`w-full px-3 py-2 rounded-xl border ${inputBg}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Rating</label>
                  <select
                    value={editingReview ? editingReview.rating : reviewForm.rating}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (editingReview) setEditingReview(prev => ({ ...prev, rating: val }));
                      else setReviewForm(prev => ({ ...prev, rating: val }));
                    }}
                    className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                  >
                    <option value={5}>5 Stars ★★★★★</option>
                    <option value={4}>4 Stars ★★★★</option>
                    <option value={3}>3 Stars ★★★</option>
                  </select>
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1">Purchased Item</label>
                  <input
                    type="text"
                    value={editingReview ? (editingReview.purchasedItem || '') : (reviewForm.purchasedItem || '')}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (editingReview) setEditingReview(prev => ({ ...prev, purchasedItem: val }));
                      else setReviewForm(prev => ({ ...prev, purchasedItem: val }));
                    }}
                    placeholder="e.g. 2000+ Viral AI Influencer Reel Bundle"
                    className={`w-full px-3 py-2 rounded-xl border ${inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className="block font-extrabold uppercase mb-1">Review Headline / Title</label>
                <input
                  type="text"
                  required
                  value={editingReview ? editingReview.title : reviewForm.title}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (editingReview) setEditingReview(prev => ({ ...prev, title: val }));
                    else setReviewForm(prev => ({ ...prev, title: val }));
                  }}
                  placeholder="e.g. Scaled from 5K to 100K in just 45 days!"
                  className={`w-full px-4 py-2 rounded-xl border ${inputBg}`}
                />
              </div>

              <div>
                <label className="block font-extrabold uppercase mb-1">Review Comment / Story</label>
                <textarea
                  rows={3}
                  required
                  value={editingReview ? editingReview.comment : reviewForm.comment}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (editingReview) setEditingReview(prev => ({ ...prev, comment: val }));
                    else setReviewForm(prev => ({ ...prev, comment: val }));
                  }}
                  className={`w-full px-4 py-2 rounded-xl border ${inputBg}`}
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => { setIsAddReviewModalOpen(false); setEditingReview(null); }}
                  className={`px-4 py-2 rounded-xl font-bold ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black rounded-xl shadow-md"
                >
                  Save Review
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: ADD / EDIT COUPON                             */}
      {/* ==================================================== */}
      {(isAddCouponModalOpen || editingCoupon) && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
          <div className={`rounded-3xl max-w-md w-full max-h-[92vh] overflow-y-auto shadow-2xl border p-4 sm:p-7 space-y-4 animate-fadeIn text-xs ${bgCard}`}>
            
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="font-black text-base">
                {editingCoupon ? 'Edit Discount Coupon' : '+ Create New Coupon'}
              </h3>
              <button
                onClick={() => { setIsAddCouponModalOpen(false); setEditingCoupon(null); }}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={editingCoupon ? handleSaveEditCoupon : handleSaveAddCoupon} className="space-y-3">
              <div>
                <label className="block font-extrabold uppercase mb-1">Coupon Code (Uppercase)</label>
                <input
                  type="text"
                  required
                  value={editingCoupon ? editingCoupon.code : couponForm.code}
                  onChange={(e) => {
                    const val = e.target.value.toUpperCase();
                    if (editingCoupon) setEditingCoupon(prev => ({ ...prev, code: val }));
                    else setCouponForm(prev => ({ ...prev, code: val }));
                  }}
                  placeholder="e.g. DIZO85"
                  className={`w-full px-4 py-2 rounded-xl border font-mono font-black text-sm ${inputBg}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Discount (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    required
                    value={editingCoupon ? editingCoupon.discountPercent : couponForm.discountPercent}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (editingCoupon) setEditingCoupon(prev => ({ ...prev, discountPercent: val }));
                      else setCouponForm(prev => ({ ...prev, discountPercent: val }));
                    }}
                    className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                  />
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1">Min Spend (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={editingCoupon ? editingCoupon.minAmount : couponForm.minAmount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (editingCoupon) setEditingCoupon(prev => ({ ...prev, minAmount: val }));
                      else setCouponForm(prev => ({ ...prev, minAmount: val }));
                    }}
                    className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className="block font-extrabold uppercase mb-1">Description / Offer Title</label>
                <input
                  type="text"
                  value={editingCoupon ? editingCoupon.description : couponForm.description}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (editingCoupon) setEditingCoupon(prev => ({ ...prev, description: val }));
                    else setCouponForm(prev => ({ ...prev, description: val }));
                  }}
                  className={`w-full px-4 py-2 rounded-xl border ${inputBg}`}
                />
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={editingCoupon ? editingCoupon.isActive : couponForm.isActive}
                    onChange={(e) => {
                      const val = e.target.checked;
                      if (editingCoupon) setEditingCoupon(prev => ({ ...prev, isActive: val }));
                      else setCouponForm(prev => ({ ...prev, isActive: val }));
                    }}
                    className="w-4 h-4 text-teal-500 rounded"
                  />
                  <span>Active & Usable by Buyers</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => { setIsAddCouponModalOpen(false); setEditingCoupon(null); }}
                  className={`px-4 py-2 rounded-xl font-bold ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black rounded-xl shadow-md"
                >
                  Save Coupon
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* MODAL: CREATE MANUAL ORDER                           */}
      {/* ==================================================== */}
      {isManualOrderModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
          <div className={`rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border p-4 sm:p-7 space-y-4 animate-fadeIn text-xs ${bgCard}`}>
            
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="font-black text-base flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-teal-400" />
                <span>+ Record Sale & Deal (Dizozet & Agencies)</span>
              </h3>
              <button
                type="button"
                onClick={() => { setIsManualOrderModalOpen(false); setIsProductPickerOpen(false); }}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveManualOrder} className="space-y-3.5">
              
              {/* Sales Channel / Agency & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-900/60 border border-teal-500/20">
                <div>
                  <label className="block font-extrabold uppercase mb-1 text-teal-400 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Agency / Sales Channel</span>
                  </label>
                  <select
                    value={defaultAgencyOptions.includes(manualOrderForm.agency) ? manualOrderForm.agency : 'custom'}
                    onChange={(e) => {
                      if (e.target.value === 'custom') {
                        setManualOrderForm(prev => ({ ...prev, agency: '' }));
                      } else {
                        setManualOrderForm(prev => ({ ...prev, agency: e.target.value }));
                      }
                    }}
                    className={`w-full px-3 py-2 rounded-xl border font-bold text-xs ${inputBg}`}
                  >
                    <option value="Dizozet Store (Direct)">⚡ Dizozet Store (Direct)</option>
                    <option value="Apex Media Agency">🏢 Apex Media Agency</option>
                    <option value="Viral Vision Studio">🏢 Viral Vision Studio</option>
                    <option value="Creator Pulse Agency">🏢 Creator Pulse Agency</option>
                    <option value="custom">✏️ + Enter Custom Agency Name...</option>
                  </select>
                  {!defaultAgencyOptions.includes(manualOrderForm.agency) && (
                    <input
                      type="text"
                      required
                      value={manualOrderForm.agency}
                      onChange={(e) => setManualOrderForm(prev => ({ ...prev, agency: e.target.value }))}
                      placeholder="Type custom Agency / Channel name..."
                      className={`w-full mt-1.5 px-3 py-1.5 rounded-xl border font-bold text-xs text-teal-400 ${inputBg}`}
                    />
                  )}
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1 text-slate-400">Deal / Campaign Notes</label>
                  <input
                    type="text"
                    value={manualOrderForm.notes || ''}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="e.g. Q4 Instagram client deal, ad bundle..."
                    className={`w-full px-3 py-2 rounded-xl border text-xs ${inputBg}`}
                  />
                </div>
              </div>

              {/* Sale Date & Time */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block font-extrabold uppercase text-amber-400">Sale Date & Time (Order Date)</label>
                  <div className="flex items-center gap-1.5 text-[10px]">
                    <button
                      type="button"
                      onClick={() => setManualOrderForm(prev => ({ ...prev, orderDate: getLocalDateTimeString() }))}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer"
                    >
                      Now
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const y = new Date(Date.now() - 86400000);
                        setManualOrderForm(prev => ({ ...prev, orderDate: getLocalDateTimeString(y) }));
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold cursor-pointer"
                    >
                      Yesterday
                    </button>
                  </div>
                </div>
                <input
                  type="datetime-local"
                  required
                  value={manualOrderForm.orderDate}
                  onChange={(e) => setManualOrderForm(prev => ({ ...prev, orderDate: e.target.value }))}
                  className={`w-full px-3.5 py-2.5 rounded-xl border font-bold ${inputBg}`}
                />
              </div>

              {/* Customer Details */}
              <div>
                <label className="block font-extrabold uppercase mb-1">Customer Name</label>
                <input
                  type="text"
                  required
                  value={manualOrderForm.customerName}
                  onChange={(e) => setManualOrderForm(prev => ({ ...prev, customerName: e.target.value }))}
                  placeholder="e.g. Vikramaditya / Client Name"
                  className={`w-full px-4 py-2 rounded-xl border ${inputBg}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Phone / WhatsApp</label>
                  <input
                    type="text"
                    required
                    value={manualOrderForm.customerPhone}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, customerPhone: e.target.value }))}
                    className={`w-full px-3 py-2 rounded-xl border font-mono ${inputBg}`}
                  />
                </div>
                <div>
                  <label className="block font-extrabold uppercase mb-1">City</label>
                  <input
                    type="text"
                    value={manualOrderForm.customerCity}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, customerCity: e.target.value }))}
                    placeholder="e.g. Mumbai, Delhi"
                    className={`w-full px-3 py-2 rounded-xl border ${inputBg}`}
                  />
                </div>
              </div>

              {/* Product Item Selection with Search Catalog Button */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block font-extrabold uppercase">Product Bought</label>
                  <button
                    type="button"
                    onClick={() => setIsProductPickerOpen(!isProductPickerOpen)}
                    className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-[11px] flex items-center gap-1 shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <Search className="w-3 h-3" />
                    <span>{isProductPickerOpen ? 'Hide Search' : '🔍 Search & Select Item'}</span>
                  </button>
                </div>

                {/* If already selected, show pill */}
                {manualOrderForm.itemTitle && (
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 mb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {manualOrderForm.thumbnail && (
                        <img
                          src={manualOrderForm.thumbnail}
                          alt=""
                          className="w-9 h-9 rounded-lg object-cover bg-slate-900 border border-slate-700 shrink-0"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      )}
                      <div className="min-w-0">
                        <div className="font-bold text-xs truncate text-white">{manualOrderForm.itemTitle}</div>
                        <div className="text-[10px] text-amber-400 font-semibold flex items-center gap-2">
                          <span>Type: {manualOrderForm.itemType}</span>
                          <span>•</span>
                          <span>Amount: ₹{manualOrderForm.itemPrice}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setManualOrderForm(prev => ({ ...prev, selectedProductId: '', itemTitle: '', thumbnail: '' }));
                        setIsProductPickerOpen(true);
                      }}
                      className="text-[10px] text-slate-400 hover:text-white underline shrink-0 cursor-pointer"
                    >
                      Change
                    </button>
                  </div>
                )}

                {/* Direct Title Input */}
                {!manualOrderForm.itemTitle && (
                  <input
                    type="text"
                    required
                    value={manualOrderForm.itemTitle}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, itemTitle: e.target.value }))}
                    placeholder="Click 'Search & Select Item' or type title manually..."
                    className={`w-full px-4 py-2.5 rounded-xl border font-bold ${inputBg}`}
                  />
                )}

                {/* Searchable Picker Dropdown */}
                {isProductPickerOpen && (
                  <div className="mt-2 p-3 rounded-2xl border border-amber-500/40 bg-slate-900 shadow-xl space-y-2 animate-fadeIn">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        autoFocus
                        placeholder="Search from 165+ bundles, passes & digital products..."
                        value={productPickerSearch}
                        onChange={(e) => setProductPickerSearch(e.target.value)}
                        className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 font-semibold focus:outline-none focus:border-amber-400"
                      />
                      {productPickerSearch && (
                        <button
                          type="button"
                          onClick={() => setProductPickerSearch('')}
                          className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Scrollable Products List */}
                    <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1 divide-y divide-slate-800/60 no-scrollbar">
                      {allCatalogProducts
                        .filter(p => !productPickerSearch || p.title.toLowerCase().includes(productPickerSearch.toLowerCase()) || (p.category && p.category.toLowerCase().includes(productPickerSearch.toLowerCase())))
                        .slice(0, 35)
                        .map((prod) => (
                          <div
                            key={prod.id}
                            onClick={() => {
                              setManualOrderForm(prev => ({
                                ...prev,
                                selectedProductId: prod.id,
                                itemTitle: prod.title,
                                itemType: prod.type,
                                itemPrice: prod.price,
                                thumbnail: prod.thumbnail,
                                googleDriveLink: prod.googleDriveLink || ''
                              }));
                              setIsProductPickerOpen(false);
                              setProductPickerSearch('');
                            }}
                            className="p-2 rounded-xl hover:bg-amber-500/10 hover:border hover:border-amber-500/30 transition-all cursor-pointer flex items-center justify-between gap-3 group"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={prod.thumbnail || '/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg'}
                                alt=""
                                className="w-8 h-8 rounded-lg object-cover bg-slate-950 border border-slate-800 shrink-0"
                                onError={(e) => { e.target.src = '/images/1500-mad-scientist-reels-bundle-4-2-1024x768.jpg'; }}
                              />
                              <div className="min-w-0">
                                <div className="font-bold text-[11px] text-slate-200 group-hover:text-amber-300 truncate max-w-xs">
                                  {prod.title}
                                </div>
                                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 uppercase">
                                  {prod.category}
                                </span>
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="text-xs font-black text-emerald-400">₹{prod.price}</span>
                              <span className="block text-[9px] text-amber-400 font-bold group-hover:underline">Select →</span>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Selling Price, Cost Incurred & Live Net Profit */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div>
                  <label className="block font-extrabold uppercase mb-1 text-emerald-400">Selling Price (₹ Bika)</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={manualOrderForm.itemPrice}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, itemPrice: e.target.value }))}
                    className={`w-full px-3 py-2 rounded-xl border font-black text-sm text-emerald-400 ${inputBg}`}
                    placeholder="e.g. 999"
                  />
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1 text-rose-400">Cost Incurred (₹ Laagat)</label>
                  <input
                    type="number"
                    min="0"
                    value={manualOrderForm.itemCost ?? 0}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, itemCost: e.target.value }))}
                    className={`w-full px-3 py-2 rounded-xl border font-black text-sm text-rose-400 ${inputBg}`}
                    placeholder="e.g. 150 (Ad / Vendor Cost)"
                  />
                  <span className="text-[10px] text-slate-400 block mt-0.5">Ad spend / vendor / ops cost</span>
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1 text-cyan-400">Net Profit (Munafa)</label>
                  <div className={`w-full px-3 py-2 rounded-xl border font-black text-sm flex items-center justify-between ${
                    (Number(manualOrderForm.itemPrice || 0) - Number(manualOrderForm.itemCost || 0)) >= 0
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  }`}>
                    <span>₹{(Number(manualOrderForm.itemPrice || 0) - Number(manualOrderForm.itemCost || 0)).toLocaleString()}</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-black/40">
                      {Number(manualOrderForm.itemPrice) > 0 
                        ? Math.round(((Number(manualOrderForm.itemPrice) - Number(manualOrderForm.itemCost || 0)) / Number(manualOrderForm.itemPrice)) * 100) + '% margin' 
                        : '0%'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Method & Order Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-extrabold uppercase mb-1">Payment Method</label>
                  <select
                    value={manualOrderForm.paymentMethod}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, paymentMethod: e.target.value }))}
                    className={`w-full px-3 py-2 rounded-xl border font-semibold ${inputBg}`}
                  >
                    <option value="UPI / WhatsApp Pay">UPI / WhatsApp</option>
                    <option value="Direct Bank Transfer">Bank Transfer (NEFT/IMPS)</option>
                    <option value="Cash / Handover">Cash / Direct</option>
                    <option value="Cashfree Gateway">Cashfree Gateway</option>
                    <option value="Card / Razorpay">Card / Razorpay</option>
                  </select>
                </div>

                <div>
                  <label className="block font-extrabold uppercase mb-1">Status</label>
                  <select
                    value={manualOrderForm.orderStatus}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, orderStatus: e.target.value }))}
                    className={`w-full px-3 py-2 rounded-xl border font-bold ${inputBg}`}
                  >
                    <option value="Delivered">Delivered</option>
                    <option value="Processing">Processing</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => { setIsManualOrderModalOpen(false); setIsProductPickerOpen(false); }}
                  className={`px-4 py-2 rounded-xl font-bold ${isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-700'}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950 font-black rounded-xl shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all"
                >
                  Save Order
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
