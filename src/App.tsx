import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ShoppingBag, Search, Globe, ShieldCheck, Heart, Sparkles,
  ArrowRight, X, Check, Lock, Plus, Trash2, Edit3,
  Package, Compass, Star, MessageCircle, Menu, Gift
} from 'lucide-react';
import { Product, CartItem, Order, LanguageCode, CurrencyCode, Category, ProductStatus } from './types';
import { INITIAL_PRODUCTS } from './data/initialProducts';
import { TRANSLATIONS } from './utils/translations';
import { ConnectedImageJourney } from './components/ConnectedImageJourney';
import { FeelingsToTreasureTrail } from './components/FeelingsToTreasureTrail';
import { CinematicJourneyFilm, ExpandedStoryVideoSection } from './components/CinematicJourneyFilm';
import { ScrapbookCornerScraps } from './components/ScrapbookCornerScraps';
import { EnvelopeEntranceExperience } from './components/EnvelopeEntranceExperience';
import pressedRoseCutout from './assets/images/pressed_dried_rose_cutout.png';
import pressedMarigoldCutout from './assets/images/pressed_dried_marigold_cutout.png';

const CURRENCIES: Record<CurrencyCode, { symbol: string; rateToUSD: number }> = {
  USD: { symbol: '$', rateToUSD: 1 },
  INR: { symbol: '₹', rateToUSD: 83.5 },
  EUR: { symbol: '€', rateToUSD: 0.92 },
  JPY: { symbol: '¥', rateToUSD: 155 },
  GBP: { symbol: '£', rateToUSD: 0.79 },
  SGD: { symbol: 'S$', rateToUSD: 1.35 },
  AUD: { symbol: 'A$', rateToUSD: 1.52 }
};

const DEFAULT_ANNOUNCEMENT = 'Every creation has a story. Discover yours.';

export default function App() {
  // Persisted Storefront State
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kora_katha_products_v6');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kora_katha_cart_v5');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('kora_katha_wishlist_v5');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kora_katha_orders_v5');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  const [announcementText, setAnnouncementText] = useState<string>(() => {
    return localStorage.getItem('kora_katha_announcement_v1') || DEFAULT_ANNOUNCEMENT;
  });
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState<boolean>(true);

  const [language, setLanguage] = useState<LanguageCode>('en');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeCollection, setActiveCollection] = useState<string>('All');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | 'available' | 'sold'>('available');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');

  // Navigation, Search Overlay & Modals
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderSearchOpen, setIsHeaderSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [customNoteInput, setCustomNoteInput] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(true);
  const [successOrder, setSuccessOrder] = useState<Order | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const pageContainerRef = useRef<HTMLDivElement | null>(null);
  const journeyTrailRef = useRef<HTMLDivElement | null>(null);
  const headerSearchInputRef = useRef<HTMLInputElement | null>(null);

  // Checkout Form State
  const [checkoutForm, setCheckoutForm] = useState({
    name: 'Priya Sengupta',
    email: 'priyasengupta@example.com',
    phone: '+91 98765 43210',
    address: '12-A Heritage Lane, Civil Lines',
    country: 'India',
    paymentMethod: 'razorpay_sandbox'
  });

  // Save state to localStorage
  useEffect(() => {
    localStorage.setItem('kora_katha_products_v6', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kora_katha_cart_v5', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kora_katha_wishlist_v5', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('kora_katha_orders_v5', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('kora_katha_announcement_v1', announcementText);
  }, [announcementText]);

  // Smooth compact header transition on scroll
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-focus header search bar when opened
  useEffect(() => {
    if (isHeaderSearchOpen) {
      const id = window.setTimeout(() => headerSearchInputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [isHeaderSearchOpen]);

  // Auto-dismiss non-blocking toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  // Currency Converter helper
  const formatPrice = (usd: number, inr: number) => {
    const curr = CURRENCIES[currency];
    if (currency === 'INR') {
      return `₹${inr.toLocaleString()}`;
    }
    const converted = usd * curr.rateToUSD;
    return `${curr.symbol}${converted.toFixed(0)}`;
  };

  // Toggle Wishlist
  const toggleWishlist = (productId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  // Add to cart handler with strict 1-of-1 check & custom note
  const handleAddToCart = (product: Product, note?: string) => {
    if (product.status !== 'available') return;
    if (cart.some(item => item.product.id === product.id)) {
      showToast('This unique 1-of-1 piece is already reserved in your bag.');
      setIsCartOpen(true);
      return;
    }
    setCart([...cart, { product, addedAt: Date.now(), customNote: note }]);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  // Checkout execution with atomic stock update
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    for (const item of cart) {
      const currentProd = products.find(p => p.id === item.product.id);
      if (!currentProd || currentProd.status !== 'available') {
        showToast(`"${item.product.title}" has already been claimed by another collector.`);
        setCart(cart.filter(i => i.product.id !== item.product.id));
        setIsCartOpen(false);
        return;
      }
    }

    const totalUSD = cart.reduce((sum, item) => sum + item.product.priceUSD, 0);
    const totalINR = cart.reduce((sum, item) => sum + item.product.priceINR, 0);

    const customNotesMap: Record<string, string> = {};
    cart.forEach(item => {
      if (item.customNote) {
        customNotesMap[item.product.id] = item.customNote;
      }
    });

    const newOrder: Order = {
      orderId: `KK-TREASURE-${Math.floor(100000 + Math.random() * 900000)}`,
      items: cart.map(i => i.product),
      totalUSD,
      totalINR,
      currency,
      customerName: checkoutForm.name,
      customerEmail: checkoutForm.email,
      customerPhone: checkoutForm.phone,
      shippingAddress: checkoutForm.address,
      country: checkoutForm.country,
      paymentMethod: checkoutForm.paymentMethod,
      paymentStatus: 'success',
      createdAt: new Date().toISOString(),
      customNotes: customNotesMap
    };

    const purchasedIds = cart.map(i => i.product.id);
    const updatedProducts = products.map(p => {
      if (purchasedIds.includes(p.id)) {
        return { ...p, status: 'sold' as ProductStatus };
      }
      return p;
    });

    setProducts(updatedProducts);
    setOrders([newOrder, ...orders]);
    setCart([]);
    setIsCheckoutOpen(false);
    setSuccessOrder(newOrder);
  };

  // Memoized Filter & Sort products so drawer/modal interactions never re-sort the vault
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products
      .filter((p) => {
        if (availabilityFilter === 'available' && p.status !== 'available') return false;
        if (availabilityFilter === 'sold' && p.status !== 'sold') return false;
        if (activeCategory !== 'All' && p.category !== activeCategory) return false;

        if (activeCollection === 'Words from the Heart' && p.category !== 'Stationery & Cards') return false;
        if (activeCollection === 'Little Moments of Warmth' && p.category !== 'Sculptural Candles') return false;
        if (activeCollection === 'Little Pieces of You' && p.category !== 'Jewellery & Art') return false;
        if (activeCollection === 'Treasures Made Just for You' && p.category !== 'Curated Gift Sets') return false;

        if (q) {
          const matchTitle = p.title.toLowerCase().includes(q);
          const matchId = p.id.toLowerCase().includes(q);
          const matchMaterial = p.materials.some((m) => m.toLowerCase().includes(q));
          const matchRegion = p.region?.toLowerCase().includes(q) || false;
          const matchArtisan = p.artisanName?.toLowerCase().includes(q) || false;
          if (!matchTitle && !matchId && !matchMaterial && !matchRegion && !matchArtisan) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        if (sortBy === 'price-asc') return a.priceUSD - b.priceUSD;
        if (sortBy === 'price-desc') return b.priceUSD - a.priceUSD;
        return 0;
      });
  }, [products, availabilityFilter, activeCategory, activeCollection, searchQuery, sortBy]);

  const availableCount = useMemo(
    () => products.filter((p) => p.status === 'available').length,
    [products]
  );
  const soldCount = useMemo(
    () => products.filter((p) => p.status === 'sold').length,
    [products]
  );

  const jumpToCatalogueSearch = () => {
    const el = document.getElementById('catalogue');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={pageContainerRef} className="min-h-screen bg-[#F3EBDD] text-[#39271F] selection:bg-[#A65F4F]/20 relative pb-20 md:pb-0">
      <EnvelopeEntranceExperience
        isOpen={isEnvelopeOpen}
        onComplete={() => setIsEnvelopeOpen(false)}
      />
      <ConnectedImageJourney containerRef={pageContainerRef} />

      {/* NON-BLOCKING ATELIER TOAST */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 md:bottom-6 right-4 sm:right-6 z-50 max-w-sm bg-[#39271F] text-[#F3EBDD] border border-[#D6C6AE]/50 px-4 py-3 rounded-lg shadow-xl flex items-center justify-between gap-3 font-ui text-xs"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-[#E7D9C3] hover:text-white p-1"
            aria-label="Close notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* SECTION 01 — MINIMAL ANNOUNCEMENT BAR */}
      {isAnnouncementVisible && announcementText.trim() && (
        <div className="bg-[#39271F] text-[#F3EBDD] border-b border-[#D6C6AE]/30 px-8 py-2 text-center relative">
          <p className="font-ui text-[11px] sm:text-xs tracking-[0.14em] uppercase font-normal leading-tight truncate">
            {announcementText}
          </p>
          <button
            type="button"
            onClick={() => setIsAnnouncementVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-[#E7D9C3]/75 hover:text-[#F3EBDD] p-1.5 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* SECTION 02 — LUXURY ATELIER NAVIGATION (Max 2 Font Families: Cormorant Garamond + DM Sans) */}
      <header
        className={`sticky top-0 z-45 bg-[#F3EBDD]/[0.97] border-b border-[#D6C6AE] transition-shadow duration-300 ${
          isScrolled ? 'shadow-[0_6px_24px_rgba(57,39,31,0.08)]' : ''
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 flex items-center justify-between gap-3 transition-all duration-300 ${
            isScrolled ? 'h-[58px] lg:h-[68px]' : 'h-[60px] lg:h-[84px]'
          }`}
        >
          {/* Left: Mobile Menu + Brand Mark */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-[#39271F] hover:bg-[#E7D9C3] rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <a href="#" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-w-0">
              <div
                className={`relative rounded-full overflow-hidden shadow-sm shrink-0 bg-[#88010F] group-hover:scale-105 transition-all ring-1 ring-[#D6C6AE] ${
                  isScrolled ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-9 h-9 sm:w-11 sm:h-11'
                }`}
              >
                <img
                  src="/src/assets/images/kora_katha_wax_seal_stamp.png"
                  alt="Kora & Katha Wax Seal"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.05]"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-serif text-lg sm:text-[1.45rem] tracking-tight font-semibold text-[#39271F] leading-none whitespace-nowrap">
                  Kora &amp; Katha
                </span>
                <span className="font-ui text-[9px] sm:text-[10px] text-[#51453D] tracking-[0.18em] uppercase mt-0.5 whitespace-nowrap">
                  Atelier · 1-of-1 Originals
                </span>
              </div>
            </a>
          </div>

          {/* Center: Clean Luxury Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9 font-ui text-[13px] tracking-[0.06em] font-medium text-[#39271F]"
          >
            <a href="#catalogue" className="hover:text-[#A65F4F] transition-colors whitespace-nowrap py-1 border-b border-transparent hover:border-[#A65F4F]">
              Shop All
            </a>
            <a href="#collections" className="hover:text-[#A65F4F] transition-colors whitespace-nowrap py-1 border-b border-transparent hover:border-[#A65F4F]">
              Collections
            </a>
            <a href="#journey" className="hover:text-[#A65F4F] transition-colors whitespace-nowrap py-1 border-b border-transparent hover:border-[#A65F4F]">
              Our Story
            </a>
            <a href="#archive" className="hover:text-[#A65F4F] transition-colors whitespace-nowrap py-1 border-b border-transparent hover:border-[#A65F4F]">
              Retired Vault
            </a>
            <a href="#contact" className="hover:text-[#A65F4F] transition-colors whitespace-nowrap py-1 border-b border-transparent hover:border-[#A65F4F]">
              Contact
            </a>
          </nav>

          {/* Right: Search Toggle, Wishlist, Shopping Bag */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsHeaderSearchOpen((prev) => !prev)}
              className={`p-2 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                isHeaderSearchOpen
                  ? 'bg-[#E7D9C3] text-[#A65F4F]'
                  : 'text-[#39271F] hover:bg-[#E7D9C3]/70 hover:text-[#A65F4F]'
              }`}
              aria-label="Search Catalogue"
              aria-expanded={isHeaderSearchOpen}
              title="Search Treasures"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              className="relative hidden sm:flex p-2 text-[#39271F] hover:bg-[#E7D9C3]/70 hover:text-[#A65F4F] rounded-full transition-colors min-h-[44px] min-w-[44px] items-center justify-center"
              aria-label="View Saved Favorites"
              title="Saved Favorites"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-[#A65F4F] text-[#F3EBDD] w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-ui font-semibold tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-[#39271F] text-[#F3EBDD] hover:bg-[#A65F4F] px-3.5 sm:px-4 py-2 rounded-full font-ui text-xs font-medium tracking-[0.04em] transition-colors shadow-sm min-h-[42px] justify-center whitespace-nowrap shrink-0"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex items-center justify-center bg-[#A65F4F] text-[#F3EBDD] min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold tabular-nums">
                {cart.length}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Luxury Search Strip */}
        {isHeaderSearchOpen && (
          <div className="border-t border-[#D6C6AE] bg-[#FAF4EA] px-4 sm:px-6 lg:px-10 py-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                jumpToCatalogueSearch();
                setIsHeaderSearchOpen(false);
              }}
              className="max-w-3xl mx-auto flex items-center gap-2.5"
            >
              <Search className="w-4 h-4 text-[#A65F4F] shrink-0" />
              <input
                ref={headerSearchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 bg-transparent font-ui text-sm text-[#39271F] placeholder:text-[#51453D]/60 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="font-ui text-xs text-[#51453D] hover:text-[#A65F4F] px-2 py-1"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="font-ui text-xs font-medium uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#39271F] text-[#F3EBDD] hover:bg-[#A65F4F] transition-colors"
              >
                Explore
              </button>
              <button
                type="button"
                onClick={() => setIsHeaderSearchOpen(false)}
                aria-label="Close search bar"
                className="p-1.5 text-[#51453D] hover:text-[#39271F]"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* MOBILE NAVIGATION DRAWER (44px+ Touch Targets) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#39271F]/55 backdrop-blur-sm flex justify-start lg:hidden">
          <div className="bg-[#F3EBDD] w-4/5 max-w-xs h-full flex flex-col justify-between shadow-2xl border-r border-[#D6C6AE] p-5 sm:p-6 overflow-y-auto animate-in slide-in-from-left duration-300">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-dashed border-[#A65F4F]/40 pb-4">
                <span className="font-serif text-2xl font-semibold text-[#39271F]">Kora &amp; Katha</span>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-[#E7D9C3] rounded-full min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5 text-[#39271F]" />
                </button>
              </div>

              <nav className="flex flex-col font-ui text-sm text-[#39271F]">
                <a href="#catalogue" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A65F4F] min-h-[44px] flex items-center border-b border-[#D6C6AE]/60">Shop All</a>
                <a href="#collections" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A65F4F] min-h-[44px] flex items-center border-b border-[#D6C6AE]/60">Collections</a>
                <a href="#journey" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A65F4F] min-h-[44px] flex items-center border-b border-[#D6C6AE]/60">Our Story</a>
                <a href="#making" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A65F4F] min-h-[44px] flex items-center border-b border-[#D6C6AE]/60">Craftsmanship</a>
                <a href="#family" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A65F4F] min-h-[44px] flex items-center border-b border-[#D6C6AE]/60">Our Family</a>
                <a href="#archive" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A65F4F] min-h-[44px] flex items-center justify-between border-b border-[#D6C6AE]/60">
                  <span>Retired Vault</span>
                  <span className="bg-[#E7D9C3] px-2 py-0.5 rounded-full text-xs font-medium tabular-nums">{soldCount}</span>
                </a>
                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#A65F4F] min-h-[44px] flex items-center border-b border-[#D6C6AE]/60">Contact</a>
                <button
                  type="button"
                  onClick={() => { setIsMobileMenuOpen(false); setIsWishlistOpen(true); }}
                  className="text-left hover:text-[#A65F4F] min-h-[44px] flex items-center justify-between border-b border-[#D6C6AE]/60"
                >
                  <span>Saved Favorites</span>
                  <span className="bg-[#E7D9C3] px-2 py-0.5 rounded-full text-xs font-medium tabular-nums">{wishlist.length}</span>
                </button>
                <button
                  type="button"
                  onClick={() => { setIsMobileMenuOpen(false); setIsAdminOpen(true); }}
                  className="text-left hover:text-[#A65F4F] min-h-[44px] flex items-center gap-2 border-b border-[#D6C6AE]/60"
                >
                  <Lock className="w-4 h-4 text-[#A65F4F]" />
                  <span>Atelier Admin</span>
                </button>
              </nav>

              <div className="flex items-center justify-between bg-[#E7D9C3] rounded-xl px-3 py-2 border border-[#D6C6AE]">
                <span className="text-xs font-ui text-[#39271F] flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#51453D]" />
                  <span>Language</span>
                </span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                  className="bg-transparent text-[#39271F] font-ui font-medium focus:outline-none cursor-pointer text-xs"
                  aria-label="Select Language"
                >
                  <option value="en">EN</option>
                  <option value="ja">JP</option>
                  <option value="ko">KR</option>
                  <option value="zh-cn">中</option>
                  <option value="th">TH</option>
                  <option value="id">ID</option>
                  <option value="vi">VI</option>
                  <option value="bn">BN</option>
                  <option value="hi">HI</option>
                </select>
              </div>
            </div>

            <div className="pt-6 border-t border-dashed border-[#A65F4F]/40 text-center font-body text-xs text-[#51453D]">
              <p>Made Once. Loved Forever.</p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 03 — ENHANCED TWO-COLUMN EDITORIAL HERO (Max 3 Fonts: Cormorant Garamond, Allura, Lora) */}
      <section className="relative overflow-x-clip handmade-linen-surface py-12 sm:py-20 lg:py-24 px-4 sm:px-10 lg:px-16 border-b border-dashed border-[#A65F4F]/40">
        <ScrapbookCornerScraps variant="hero" />

        <div className="absolute inset-0 opacity-[0.10] mix-blend-multiply pointer-events-none">
          <img
            src="/src/assets/images/hero_craft_gallery_1797402986584.jpg"
            alt="Atelier craft background"
            decoding="async"
            className="w-full h-full object-cover filter sepia-[0.3]"
          />
        </div>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT COLUMN: Editorial Positioning + CTAs + Pressed Botanicals */}
          <div className="lg:col-span-7 relative z-20">
            <div className="pt-14 pb-2 sm:pt-16 sm:pb-6 lg:py-6 lg:pl-14 lg:pr-4 space-y-5 sm:space-y-6 text-center lg:text-left relative">
              {/* Backgroundless pressed dried botanicals gently framing the calligraphy */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-2 left-1 sm:left-2 lg:-left-10 lg:top-0 w-16 sm:w-24 lg:w-36 z-0 animate-botanical-settle"
              >
                <img
                  src={pressedRoseCutout}
                  alt=""
                  decoding="async"
                  className="w-full h-auto bg-transparent animate-botanical-breeze-left drop-shadow-[2px_4px_5px_rgba(57,39,31,0.20)]"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-1 right-0 sm:right-2 lg:-right-4 lg:top-16 w-32 sm:w-44 lg:w-60 z-0 animate-botanical-settle"
                style={{ animationDelay: '0.45s' }}
              >
                <img
                  src={pressedMarigoldCutout}
                  alt=""
                  decoding="async"
                  className="w-full h-auto bg-transparent animate-botanical-breeze-right drop-shadow-[2px_4px_6px_rgba(57,39,31,0.18)]"
                />
              </div>

              {/* Small Brand Introduction & Provenance */}
              <div className="relative z-10 animate-calligraphy-ink flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <span className="vintage-80s-stamp inline-flex items-center gap-1.5 px-3 py-1 rounded-[2px] bg-[#F3EBDD]/80 text-[10px] sm:text-[11px] font-serif tracking-[0.18em] uppercase text-[#A65F4F] font-semibold">
                  <span>Kora &amp; Katha Atelier</span>
                  <span aria-hidden="true">·</span>
                  <span>Handcrafted</span>
                </span>
                <span className="text-[11px] sm:text-xs font-serif tracking-[0.16em] uppercase text-[#51453D] font-medium">
                  Strictly 1-of-1 Provenance
                </span>
              </div>

              {/* Large Editorial Headline + Script Secondary Headline */}
              <div className="relative z-10 space-y-1">
                <h1 className="font-serif text-[2.2rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4.2rem] font-semibold tracking-tight text-[#39271F] leading-[1.12] text-balance">
                  <span className="animate-calligraphy-write">Every little treasure</span>
                  <br />
                  <span
                    className="font-script font-normal text-[3.1rem] sm:text-6xl lg:text-[4.5rem] xl:text-[5.15rem] text-[#A65F4F] leading-[1.06] animate-calligraphy-write inline-block pr-2"
                    style={{ animationDelay: '0.55s' }}
                  >
                    exists only once.
                  </span>
                </h1>

                {/* Decorative Fountain-Pen Flourish Divider */}
                <div className="flex justify-center lg:justify-start pt-1" aria-hidden="true">
                  <svg
                    viewBox="0 0 320 32"
                    className="w-52 sm:w-72 h-6 sm:h-7 overflow-visible text-[#A65F4F]"
                    fill="none"
                  >
                    <path
                      d="M 4 18 C 52 6, 118 28, 178 14 C 216 5, 256 17, 294 11 C 304 9, 312 13, 306 19 C 300 24, 290 21, 295 14"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="animate-flourish-draw"
                    />
                    <path
                      d="M 142 17 C 148 11, 158 11, 162 17 C 156 22, 146 22, 142 17 Z"
                      fill="#A65F4F"
                      fillOpacity="0.65"
                      className="animate-calligraphy-ink"
                    />
                  </svg>
                </div>
              </div>

              {/* Short Supporting Description */}
              <div className="relative z-10 space-y-2.5 max-w-xl mx-auto lg:mx-0 animate-calligraphy-ink" style={{ animationDelay: '0.35s' }}>
                <p className="font-script text-2xl sm:text-[1.85rem] text-[#A65F4F] leading-snug">
                  Not Just Handmade. Made With Emotion.
                </p>
                <p className="font-body text-[15px] sm:text-[17px] text-[#51453D] font-normal leading-[1.72]">
                  Handcrafted once by master artisans and sealed forever. Once an edition leaves our vault, the pattern is retired—you will never find these pieces anywhere else.
                </p>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="relative z-10 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2 animate-calligraphy-ink" style={{ animationDelay: '0.5s' }}>
                <a
                  href="#catalogue"
                  className="w-full sm:w-auto justify-center px-7 py-3.5 bg-[#39271F] text-[#F3EBDD] font-serif text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] rounded-full hover:bg-[#A65F4F] transition-colors shadow-md flex items-center gap-2.5 min-h-[46px] border border-[#D6C6AE]/45 whitespace-nowrap"
                >
                  <span>Explore Available Treasures</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#archive"
                  className="w-full sm:w-auto justify-center px-7 py-3.5 bg-[#F3EBDD]/90 border border-dashed border-[#A65F4F]/75 text-[#39271F] font-serif text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] rounded-full hover:bg-[#E7D9C3] transition-colors shadow-sm min-h-[46px] flex items-center whitespace-nowrap"
                >
                  Discover the Retired Vault
                </a>
              </div>

              {/* Small Edition & Availability Indicators + Replay 1980s Envelope */}
              <div className="relative z-10 pt-3.5 border-t border-dashed border-[#A65F4F]/35 flex flex-wrap items-center justify-center lg:justify-start gap-x-3.5 gap-y-1.5 text-xs font-serif text-[#51453D] tabular-nums max-w-xl mx-auto lg:mx-0">
                <span>Edition 01 of 01</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#A65F4F]">{availableCount} Unclaimed in Vault</span>
                <span aria-hidden="true">·</span>
                <span>{soldCount} Permanently Retired</span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setIsEnvelopeOpen(true)}
                  className="font-ui text-[11px] uppercase tracking-[0.12em] font-medium text-[#A65F4F] hover:text-[#39271F] underline underline-offset-4 transition-colors py-1"
                >
                  Replay 1980s Envelope
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Framed Heirloom Still Showcase */}
          <div className="lg:col-span-5 flex justify-center pt-2 lg:pt-0 pb-2 sm:pb-0">
            <div data-journey-stop="hero" data-journey-group="hero" className="relative w-[272px] max-w-full sm:w-[340px] lg:w-[360px] hero-vintage-scrap-frame rotate-[1.2deg] sm:rotate-[1.8deg] rounded-[2px]">
              <div className="hero-scrap-tape" aria-hidden="true"></div>
              <div className="relative aspect-[4/5] overflow-hidden bg-[#D4B88B] p-1 border border-[#7E5534]/50 shadow-inner">
                <img
                  src="/assets/aistudio/IMG_2651_8a60e8f6.jpeg"
                  alt="Handmade Botanical Envelope & Letter"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover filter sepia-[0.12] transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-1.5">
                <p className="font-script text-2xl sm:text-[1.65rem] text-[#39271F] flex-1 text-center leading-none">
                  Made Once. Loved Forever.
                </p>
                <span
                  className="w-6 h-6 rounded-full bg-[#A65F4F] border border-[#39271F]/40 shadow-sm flex items-center justify-center text-[10px] text-[#F3EBDD] font-serif shrink-0"
                  title="Archival Wax Seal"
                >
                  ✦
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — ENLARGED SECOND SECTION: FULL-BLEED VIDEO WITH ANIMATED FADE-OUT GRAPHICS */}
      <ExpandedStoryVideoSection />

      {/* THE TREASURE MAP: 5 CONNECTED DESTINATIONS (Max 3 Fonts: Playfair Display, Lora, Allura) */}
      <section id="journey" className="relative overflow-x-clip handmade-paper-surface py-16 sm:py-24 px-4 sm:px-10 lg:px-16">
        <ScrapbookCornerScraps variant="journey" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-2.5 sm:space-y-3 relative z-20 bg-[#FAF4EA]/92 rounded-xl px-5 sm:px-8 py-5 border border-[#D6C6AE] shadow-sm">
            <span className="font-script text-3xl sm:text-4xl text-[#A65F4F] block">The Treasure Map Trail</span>
            <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#39271F] text-balance">A Journey Connected by Emotion</h2>
            <p className="font-body text-xs sm:text-sm text-[#51453D] leading-relaxed">
              Follow our illustrated trail from the initial spark of emotion to the moment your little treasure becomes a lasting keepsake.
            </p>
          </div>

          <div ref={journeyTrailRef} className="relative pt-4 pb-8">
            <FeelingsToTreasureTrail containerRef={journeyTrailRef} />

            <div className="grid grid-cols-1 md:grid-cols-6 gap-y-12 md:gap-6 items-start relative">
              {[
                {
                  step: '01',
                  title: 'The Feeling',
                  desc: 'Where every creation begins—inspired by love, nostalgia and heartfelt intentions.',
                  icon: Heart,
                  bgImg: '/src/assets/images/journey_s1_card_painting_1797419788884.jpg',
                  staggerDesktop: 'md:mt-12',
                  staggerMobile: 'mr-auto w-[86%] sm:w-[78%] md:w-full',
                  anchorPos: 'right-[-7px] top-1/2 -translate-y-1/2 md:right-[-7px] md:top-[38%]'
                },
                {
                  step: '02',
                  title: 'The Idea',
                  desc: 'Where you share your personal requirements, names, dates and custom messages.',
                  icon: Edit3,
                  bgImg: '/src/assets/images/journey_s2_fountain_letter_1797419789570.jpg',
                  staggerDesktop: 'md:mt-0',
                  staggerMobile: 'ml-auto w-[86%] sm:w-[78%] md:w-full',
                  anchorPos: 'left-[-7px] top-1/2 -translate-y-1/2 md:left-auto md:right-[-7px] md:top-[42%]'
                },
                {
                  step: '03',
                  title: 'The Making',
                  desc: 'Where cards, candles and jewellery are lovingly handcrafted by skilled artisans.',
                  icon: Sparkles,
                  bgImg: '/src/assets/images/journey_s7_sculptural_candles_1797419791720.jpg',
                  staggerDesktop: 'md:mt-24',
                  staggerMobile: 'mr-auto w-[86%] sm:w-[78%] md:w-full',
                  anchorPos: 'right-[-7px] top-1/2 -translate-y-1/2 md:left-[-7px] md:right-auto md:top-[32%]'
                },
                {
                  step: '04',
                  title: 'The Journey',
                  desc: 'Where each treasure is wrapped with ribbons, pressed flowers and handwritten notes.',
                  icon: Compass,
                  bgImg: '/src/assets/images/journey_s3_closing_envelope_1797419789827.jpg',
                  staggerDesktop: 'md:mt-14',
                  staggerMobile: 'ml-auto w-[86%] sm:w-[78%] md:w-full',
                  anchorPos: 'left-[-7px] top-1/2 -translate-y-1/2 md:left-auto md:right-[-7px] md:top-[45%]'
                },
                {
                  step: '05',
                  title: 'The Treasure',
                  desc: 'Where the parcel reaches someone special and becomes a cherished memory.',
                  icon: Gift,
                  bgImg: '/src/assets/images/journey_s10_final_collection_1797419791910.jpg',
                  staggerDesktop: 'md:mt-2',
                  staggerMobile: 'mr-auto w-[86%] sm:w-[78%] md:w-full',
                  anchorPos: 'right-[-7px] top-1/2 -translate-y-1/2 md:right-[-7px] md:top-[40%]'
                }
              ].map((dest, idx) => {
                const Icon = dest.icon;
                return (
                  <div
                    key={dest.step}
                    data-journey-card={dest.step}
                    className={`scrapbook-note p-5 rounded-xl flex flex-col justify-between relative group hover:-translate-y-1 transition-transform ${dest.staggerDesktop} ${dest.staggerMobile}`}
                  >
                    <div className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden z-0" aria-hidden="true">
                      <img
                        src={dest.bgImg}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter sepia-[0.12]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-[#FAF4EA]/90 via-[#FAF4EA]/85 to-[#F3EBDD]/93" />
                    </div>

                    <span
                      data-trail-anchor={dest.step}
                      className={`absolute ${dest.anchorPos} opacity-0 pointer-events-none w-1 h-1`}
                      aria-hidden="true"
                    />

                    <div className="absolute -top-3 -right-3 z-20 bg-[#A65F4F] text-[#F3EBDD] font-editorial w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shadow tabular-nums">
                      {dest.step}
                    </div>
                    <div className="space-y-3 relative z-10">
                      <div className="w-10 h-10 bg-[#E7D9C3]/90 rounded-full flex items-center justify-center text-[#A65F4F] mb-2 border border-[#D6C6AE]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-editorial text-lg font-semibold text-[#39271F]">{dest.title}</h3>
                      <p className="font-body text-xs text-[#51453D] leading-relaxed">{dest.desc}</p>
                    </div>
                    <div className="pt-4 mt-4 border-t border-dashed border-[#A65F4F]/35 font-script text-lg text-[#A65F4F] relative z-10">
                      Destination {idx + 1} ✦
                    </div>
                  </div>
                );
              })}

              {/* Final Collector Memory Node */}
              <div className="flex flex-col items-center justify-center text-center md:mt-4 relative z-20 ml-auto md:ml-0 w-[65%] md:w-full py-4">
                <div className="relative inline-flex items-center justify-center">
                  <span
                    data-trail-anchor="end-x"
                    className="absolute -left-2 top-1/2 -translate-y-1/2 opacity-0 pointer-events-none w-1 h-1"
                    aria-hidden="true"
                  />
                  <div
                    data-journey-end="true"
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#39271F] border-2 border-[#A65F4F] overflow-hidden shadow-lg"
                  >
                    <img
                      src="/src/assets/images/happy_customer_gift_1797417181915.jpg"
                      alt="Collector holding bespoke handmade gift parcel"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter sepia-[0.08]"
                    />
                  </div>
                </div>
                <p className="font-editorial text-sm font-semibold text-[#39271F] mt-3">Memory Created</p>
                <p className="font-script text-xl text-[#A65F4F]">From Our Hands to Your Heart</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CURATED COLLECTIONS (Max 3 Fonts: Cormorant Garamond, Lora, Allura) */}
      <section id="collections" className="relative overflow-x-clip py-12 sm:py-20 px-4 sm:px-10 lg:px-16 mx-3 sm:mx-6 xl:mx-auto max-w-7xl handmade-sage-wash rounded-2xl border border-dashed border-[#A65F4F]/35 mb-12 sm:mb-14 shadow-sm">
        <ScrapbookCornerScraps variant="collections" />

        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12 relative z-20 space-y-2">
          <span className="font-script text-3xl sm:text-4xl text-[#A65F4F] block">Curated Collections</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#39271F] text-balance">Treasures Categorized by Emotion</h2>
          {activeCollection !== 'All' && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => { setActiveCollection('All'); setActiveCategory('All'); }}
                className="inline-flex items-center gap-1.5 text-xs font-body text-[#A65F4F] bg-[#FAF4EA] border border-[#D6C6AE] px-3.5 py-1.5 rounded-full hover:bg-[#E7D9C3] transition-colors"
              >
                <span>Viewing: {activeCollection}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
          {[
            {
              name: 'Words from the Heart',
              cat: 'Stationery & Cards',
              desc: 'Handmade personalised greeting cards & journals',
              img: '/src/assets/images/pressing_botanical_cards_1797413811842.jpg',
              paperClass: 'scrapbook-paper-aged rotate-[-1deg]',
              tapeStyle: 'bg-[#E7D9C3]/85 rotate-[-2deg]',
              labelClass: 'bg-[#FAF4EA]/92 border border-[#D6C6AE]'
            },
            {
              name: 'Little Moments of Warmth',
              cat: 'Sculptural Candles',
              desc: 'Scented soy pillar & terracotta candles',
              img: '/src/assets/images/pouring_terracotta_candles_1797413811201.jpg',
              paperClass: 'scrapbook-paper-sage rotate-[0.9deg]',
              tapeStyle: 'bg-[#E7D9C3]/85 rotate-[2deg]',
              labelClass: 'bg-[#FAF4EA]/95 border border-[#707B60]/45'
            },
            {
              name: 'Little Pieces of You',
              cat: 'Jewellery & Art',
              desc: 'Handcrafted terracotta & botanical clay jewellery',
              img: '/src/assets/images/collection_clay_jewellery_1797493468550.jpg',
              paperClass: 'scrapbook-paper-grid rotate-[-0.8deg]',
              tapeStyle: 'bg-[#DFC5B8]/80 rotate-[-1.5deg]',
              labelClass: 'bg-[#FAF4EA]/92 border border-[#D6C6AE]'
            },
            {
              name: 'Treasures Made Just for You',
              cat: 'Curated Gift Sets',
              desc: 'Personalised keepsake gift boxes',
              img: '/src/assets/images/preparing_family_parcels_1797413814294.jpg',
              paperClass: 'scrapbook-paper-kraft rotate-[1.2deg]',
              tapeStyle: 'bg-[#E7D9C3]/85 rotate-[1.5deg]',
              labelClass: 'bg-[#FAF4EA]/94 border border-[#D6C6AE]'
            }
          ].map(col => (
            <div
              key={col.name}
              data-journey-stop={`col-${col.name}`}
              data-journey-group="collections"
              onClick={() => {
                setActiveCollection(col.name);
                setActiveCategory(col.cat);
                jumpToCatalogueSearch();
              }}
              className={`scrapbook-paper-base ${col.paperClass} cursor-pointer group rounded-sm`}
            >
              <div className={`masking-tape ${col.tapeStyle}`} aria-hidden="true" />
              <div className="aspect-[4/3] overflow-hidden bg-[#E7D9C3] p-1 border border-[#D6C6AE] shadow-inner mb-2 sm:mb-3">
                <img src={col.img} alt={col.name} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter sepia-[0.1]" />
              </div>
              <div className={`${col.labelClass} px-2.5 sm:px-3 py-2 rounded-[2px] shadow-sm`}>
                <h3 className="font-serif text-xs sm:text-base font-semibold text-[#39271F] leading-snug">{col.name}</h3>
                <p className="font-body text-[10px] sm:text-[11px] text-[#51453D] mt-0.5 leading-snug line-clamp-2">{col.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* IRREPLACEABLE PROVENANCE LEDGER (Max 3 Fonts: Cormorant Garamond, Lora, DM Sans) */}
      <section className="relative overflow-x-clip z-20 bg-[#39271F] text-[#F3EBDD] border-y border-[#D6C6AE]/35 py-12 sm:py-16 px-5 sm:px-10 lg:px-16">
        <ScrapbookCornerScraps variant="provenance" compact />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#D6C6AE]/25 relative z-20">
          <div className="pt-4 md:pt-0 md:pr-8 space-y-2">
            <p className="text-[11px] font-ui uppercase tracking-[0.16em] text-[#E7D9C3]">01 · Strictly One-of-One</p>
            <h3 className="font-serif text-2xl font-semibold text-[#FAF4EA]">Impossible to Duplicate</h3>
            <p className="font-body text-xs sm:text-sm text-[#E7D9C3]/90 leading-relaxed">
              Every wildflower pressing, raw stone placement, and wax pour occurs once—each creation carries its own singular identity.
            </p>
          </div>
          <div className="pt-6 md:pt-0 md:px-8 space-y-2">
            <p className="text-[11px] font-ui uppercase tracking-[0.16em] text-[#E7D9C3]">02 · Retired Upon Claim</p>
            <h3 className="font-serif text-2xl font-semibold text-[#FAF4EA]">Never Restocked Anywhere</h3>
            <p className="font-body text-xs sm:text-sm text-[#E7D9C3]/90 leading-relaxed">
              Once a collector claims an edition, it moves permanently into our Retired Vault and becomes part of the studio archive.
            </p>
          </div>
          <div className="pt-6 md:pt-0 md:pl-8 space-y-2">
            <p className="text-[11px] font-ui uppercase tracking-[0.16em] text-[#E7D9C3]">03 · Signed Archive Dossier</p>
            <h3 className="font-serif text-2xl font-semibold text-[#FAF4EA]">Wax-Sealed Provenance</h3>
            <p className="font-body text-xs sm:text-sm text-[#E7D9C3]/90 leading-relaxed">
              Each piece is presented with its individual registry identifier and craft notes from the hands that shaped it.
            </p>
          </div>
        </div>
      </section>

      {/* CATALOGUE SECTION (Max 3 Fonts: Cormorant Garamond, Lora, DM Sans) */}
      <section id="catalogue" className="relative overflow-x-clip py-14 sm:py-22 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <ScrapbookCornerScraps variant="catalogue" />

        <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-6 sm:mb-8 border-b border-dashed border-[#A65F4F]/35 pb-5 sm:pb-6 bg-[#F3EBDD]/90 rounded-t-xl px-2">
          <div>
            <span className="font-ui text-[11px] uppercase tracking-[0.2em] text-[#A65F4F] font-medium block">
              Private Collector Vault
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#39271F] mt-1">
              The 1-of-1 Atelier Catalogue
            </h2>
            <p className="font-body text-xs text-[#51453D] mt-1.5 tabular-nums">
              {availableCount} unclaimed editions currently available · Once gone, retired forever
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#E7D9C3] p-1.5 rounded-xl border border-[#D6C6AE] overflow-x-auto max-w-full">
            {['All', 'Stationery & Cards', 'Sculptural Candles', 'Jewellery & Art', 'Curated Gift Sets'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => { setActiveCategory(cat); setActiveCollection('All'); }}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-ui tracking-wide rounded-lg transition-all whitespace-nowrap min-h-[36px] flex items-center ${
                  activeCategory === cat && activeCollection === 'All'
                    ? 'bg-[#39271F] text-[#F3EBDD] shadow-sm font-medium'
                    : 'text-[#39271F] hover:text-[#A65F4F]'
                }`}
              >
                {cat === 'All' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-20 journal-folio-sheet p-3.5 sm:p-5 rounded-xl mb-8 sm:mb-12 flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch md:items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#A65F4F]" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-[#F3EBDD] rounded-xl text-xs sm:text-sm font-ui text-[#39271F] border border-[#D6C6AE] focus:outline-none focus:ring-2 focus:ring-[#A65F4F]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto justify-between md:justify-end">
            <div className="flex items-center bg-[#F3EBDD] rounded-xl p-1 border border-[#D6C6AE] overflow-x-auto w-full sm:w-auto justify-between sm:justify-start">
              <button
                type="button"
                onClick={() => setAvailabilityFilter('available')}
                className={`px-3 py-1.5 text-[11px] sm:text-xs font-ui rounded-lg transition-colors whitespace-nowrap ${
                  availabilityFilter === 'available' ? 'bg-[#39271F] text-[#F3EBDD] font-medium' : 'text-[#51453D] hover:text-[#39271F]'
                }`}
              >
                Available Only
              </button>
              <button
                type="button"
                onClick={() => setAvailabilityFilter('sold')}
                className={`px-3 py-1.5 text-[11px] sm:text-xs font-ui rounded-lg transition-colors whitespace-nowrap tabular-nums ${
                  availabilityFilter === 'sold' ? 'bg-[#39271F] text-[#F3EBDD] font-medium' : 'text-[#51453D] hover:text-[#39271F]'
                }`}
              >
                Retired Vault ({soldCount})
              </button>
              <button
                type="button"
                onClick={() => setAvailabilityFilter('all')}
                className={`px-3 py-1.5 text-[11px] sm:text-xs font-ui rounded-lg transition-colors whitespace-nowrap ${
                  availabilityFilter === 'all' ? 'bg-[#39271F] text-[#F3EBDD] font-medium' : 'text-[#51453D] hover:text-[#39271F]'
                }`}
              >
                All
              </button>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'price-asc' | 'price-desc')}
              className="w-full sm:w-auto bg-[#FAF4EA] text-[#39271F] px-3 py-2.5 rounded-xl text-xs sm:text-sm font-ui border border-[#D6C6AE] focus:outline-none focus:ring-2 focus:ring-[#A65F4F] cursor-pointer"
              aria-label="Sort by"
            >
              <option value="newest">Newest Discovery</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#E7D9C3]/45 rounded-2xl border border-dashed border-[#A65F4F]/50">
            <Package className="w-12 h-12 text-[#A65F4F] mx-auto mb-4 stroke-1" />
            <h3 className="font-serif text-2xl font-semibold text-[#39271F]">No matching creations found</h3>
            <p className="text-xs font-body text-[#51453D] mt-2">Try adjusting your search criteria or switch to view the retired vault.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-7">
            {filteredProducts.map((product, index) => {
              const isAvailable = product.status === 'available';
              const isInCart = cart.some(i => i.product.id === product.id);
              const isFav = wishlist.includes(product.id);
              const rotation = index % 2 === 0 ? 'rotate-[0.6deg]' : 'rotate-[-0.6deg]';
              return (
                <div
                  key={product.id}
                  data-journey-stop={`prod-${product.id}`}
                  data-journey-group="catalogue"
                  className={`scrapbook-grid-sheet ${rotation} flex flex-col justify-between rounded-[2px] ${
                    !isAvailable ? 'opacity-85' : ''
                  }`}
                >
                  <div className="scrapbook-kraft-mount">
                    <div className="catalogue-tape" aria-hidden="true" />
                    <div
                      className="relative aspect-[4/3] bg-[#E7D9C3] overflow-hidden cursor-pointer border border-[#D6C6AE]"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover transition-transform duration-500 ${
                          isAvailable ? 'filter sepia-[0.08] hover:scale-[1.04]' : 'filter grayscale-[50%] brightness-80'
                        }`}
                      />

                      <div className="absolute top-1.5 left-1.5 max-w-[calc(100%-38px)]">
                        {isAvailable ? (
                          <span className="inline-block max-w-full truncate bg-[#39271F]/90 text-[#F3EBDD] border border-[#D6C6AE]/50 text-[8px] sm:text-[9px] font-ui uppercase tracking-[0.12em] px-1.5 sm:px-2 py-0.5 shadow-sm">
                            1 of 1 · {product.id}
                          </span>
                        ) : (
                          <span className="inline-block max-w-full truncate bg-[#39271F]/90 text-[#E7D9C3] border border-[#A65F4F]/60 text-[8px] sm:text-[9px] font-ui uppercase tracking-[0.12em] px-1.5 sm:px-2 py-0.5 shadow-sm">
                            Retired
                          </span>
                        )}
                      </div>

                      {!isAvailable && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <span className="border border-[#F3EBDD]/80 bg-[#39271F]/85 text-[#F3EBDD] font-ui text-[9px] sm:text-[11px] uppercase tracking-[0.16em] px-2.5 py-1 -rotate-12 shadow">
                            Retired · Claimed
                          </span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={(e) => toggleWishlist(product.id, e)}
                        className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 p-1.5 sm:p-2 bg-[#F3EBDD]/90 hover:bg-[#FAF4EA] rounded-full shadow-sm transition-transform hover:scale-105 min-h-[30px] min-w-[30px] sm:min-h-[36px] sm:min-w-[36px] flex items-center justify-center"
                        title={isFav ? 'Remove from Favorites' : 'Save to Favorites'}
                        aria-label={isFav ? 'Remove from Favorites' : 'Save to Favorites'}
                      >
                        <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isFav ? 'fill-[#A65F4F] text-[#A65F4F]' : 'text-[#39271F]'}`} />
                      </button>
                    </div>
                  </div>

                  <div className="pt-3 flex-1 flex flex-col justify-between space-y-2.5">
                    <div>
                      <span className="text-[9px] sm:text-[10px] uppercase font-ui text-[#A65F4F] font-medium tracking-[0.12em] block truncate">
                        {product.category}
                      </span>

                      <h3
                        onClick={() => setSelectedProduct(product)}
                        className="font-serif text-sm sm:text-[1.08rem] font-semibold text-[#39271F] line-clamp-2 hover:text-[#A65F4F] cursor-pointer mt-0.5 leading-snug transition-colors"
                      >
                        {product.title}
                      </h3>

                      <p className="mt-1 text-[10px] sm:text-[11px] font-body text-[#51453D] truncate">
                        {product.artisanName} · {product.region}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-dashed border-[#D6C6AE] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <span className="font-ui text-sm sm:text-[15px] font-semibold text-[#39271F] truncate tabular-nums">
                        {formatPrice(product.priceUSD, product.priceINR)}
                      </span>

                      {isAvailable ? (
                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          className={`w-full sm:w-auto justify-center px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-ui font-medium transition-colors shadow-sm whitespace-nowrap min-h-[36px] flex items-center ${
                            isInCart
                              ? 'bg-[#39271F] text-[#E7D9C3] border border-[#D6C6AE]/50'
                              : 'bg-[#A65F4F] text-[#F3EBDD] hover:bg-[#39271F]'
                          }`}
                        >
                          {isInCart ? 'In Bag' : 'Claim 1-of-1'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(product)}
                          className="text-left sm:text-right text-[11px] font-ui text-[#51453D] hover:text-[#A65F4F] whitespace-nowrap underline underline-offset-4 min-h-[32px]"
                        >
                          View Archive
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* OUR MAKING JOURNEY (Max 3 Fonts: Playfair Display, Lora, Allura) */}
      <section id="making" className="relative overflow-x-clip py-14 sm:py-22 px-4 sm:px-10 lg:px-16 mx-3 sm:mx-6 xl:mx-auto max-w-7xl handmade-linen-surface rounded-2xl border border-dashed border-[#A65F4F]/35 my-6">
        <ScrapbookCornerScraps variant="making" />

        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-2.5 sm:space-y-3 relative z-20">
          <span className="font-script text-3xl sm:text-4xl text-[#A65F4F] block">Atelier Craftsmanship</span>
          <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#39271F] text-balance">Little things, made with lots of love.</h2>
          <p className="font-body text-xs sm:text-sm text-[#51453D] leading-relaxed">
            Witness the unhurried handmade steps behind our cards, scented candles, and jewellery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
          <div data-journey-stop="making-cards" data-journey-group="making" className="polaroid-card p-6 space-y-4 rotate-[-0.6deg]">
            <div className="washi-tape" aria-hidden="true" />
            <div className="aspect-[4/3] rounded overflow-hidden bg-[#F3EBDD] border border-[#D6C6AE]">
              <img src="/src/assets/images/making_paper_pulp_1797413812412.jpg" alt="Making Cards" loading="lazy" decoding="async" className="w-full h-full object-cover filter sepia-[0.08]" />
            </div>
            <h3 className="font-editorial text-xl font-semibold text-[#39271F]">Handmade Cards &amp; Stationery</h3>
            <ul className="space-y-2 font-body text-xs text-[#51453D] border-t border-dashed border-[#D6C6AE] pt-3">
              <li>01 · Selecting cotton rag paper pulp</li>
              <li>02 · Sketching &amp; pressing dried flora</li>
              <li>03 · Traditional Kantha spine stitching</li>
              <li>04 · Hand-stamping gold leaf accents</li>
            </ul>
          </div>

          <div data-journey-stop="making-candles" data-journey-group="making" className="polaroid-card p-6 space-y-4 rotate-[0.5deg]">
            <div className="washi-tape" aria-hidden="true" />
            <div className="aspect-[4/3] rounded overflow-hidden bg-[#F3EBDD] border border-[#D6C6AE]">
              <img src="/src/assets/images/journey_s8_lit_flower_candle_1797419791338.jpg" alt="Making Candles" loading="lazy" decoding="async" className="w-full h-full object-cover filter sepia-[0.08]" />
            </div>
            <h3 className="font-editorial text-xl font-semibold text-[#39271F]">Scented Soy &amp; Terracotta Candles</h3>
            <ul className="space-y-2 font-body text-xs text-[#51453D] border-t border-dashed border-[#D6C6AE] pt-3">
              <li>01 · Wheel-throwing unglazed terracotta</li>
              <li>02 · Blending organic soy &amp; beeswax</li>
              <li>03 · Infusing vetiver &amp; sandalwood oils</li>
              <li>04 · Hand-pouring in small batches</li>
            </ul>
          </div>

          <div data-journey-stop="making-jewellery" data-journey-group="making" className="polaroid-card p-6 space-y-4 rotate-[-0.4deg]">
            <div className="washi-tape" aria-hidden="true" />
            <div className="aspect-[4/3] rounded overflow-hidden bg-[#F3EBDD] border border-[#D6C6AE]">
              <img src="/src/assets/images/making_clay_jewellery_1797493471089.jpg" alt="Sculpting Clay Jewellery" loading="lazy" decoding="async" className="w-full h-full object-cover filter sepia-[0.08]" />
            </div>
            <h3 className="font-editorial text-xl font-semibold text-[#39271F]">Handcrafted Clay Jewellery &amp; Art</h3>
            <ul className="space-y-2 font-body text-xs text-[#51453D] border-t border-dashed border-[#D6C6AE] pt-3">
              <li>01 · Kneading &amp; conditioning natural earthen clay</li>
              <li>02 · Hand-carving petals &amp; botanical motifs</li>
              <li>03 · Kiln-firing &amp; painting with mineral slips</li>
              <li>04 · Stringing on braided cotton &amp; jute cords</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 20-SECOND CINEMATIC HANDMADE JOURNEY (Max 3 Fonts: Cormorant Garamond, Lora, Allura) */}
      <section id="film" className="relative overflow-x-clip py-12 sm:py-22 px-3 sm:px-6 lg:px-12 max-w-5xl mx-auto text-center">
        <div className="scrapbook-note relative overflow-hidden p-5 sm:p-12 lg:p-14 rounded-2xl space-y-5 sm:space-y-6">
          <ScrapbookCornerScraps variant="film" compact />
          <div className="relative z-20 space-y-2.5 sm:space-y-3">
            <span className="font-script text-3xl sm:text-4xl text-[#A65F4F] block">A Short Film</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#39271F] text-balance">
              From Emotion to Handmade Treasure
            </h2>
            <p className="font-body text-xs sm:text-sm text-[#51453D] max-w-xl mx-auto leading-relaxed">
              Watch delicate brushstrokes, fountain ink, warm sealing wax, pressed blooms, glowing floral candles, and heirloom stones come together in a twenty-second visual story.
            </p>
          </div>

          <CinematicJourneyFilm />
        </div>
      </section>

      {/* THE FAMILY SECTION (Max 3 Fonts: Cormorant Garamond, Lora, Allura) */}
      <section id="family" className="relative overflow-x-clip py-14 sm:py-22 px-4 sm:px-10 lg:px-16 handmade-rose-wash border-y border-dashed border-[#A65F4F]/30">
        <ScrapbookCornerScraps variant="family" />

        <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12 relative z-20">
          <div className="text-center max-w-2xl mx-auto space-y-2.5 sm:space-y-3 relative z-20">
            <span className="font-script text-3xl sm:text-4xl text-[#A65F4F] block">Our Growing Family</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#39271F] text-balance">More than customers. Part of our family.</h2>
            <p className="font-body text-xs sm:text-sm text-[#51453D] leading-relaxed">
              Memories, anniversary surprises, and unboxing moments shared by our collectors across the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div data-journey-stop="family-1" data-journey-group="family" className="scrapbook-note p-6 rounded-xl space-y-4 rotate-[-0.8deg]">
              <div className="washi-tape" aria-hidden="true" />
              <div className="aspect-[4/3] rounded overflow-hidden bg-[#F3EBDD] border border-[#D6C6AE]">
                <img src="/src/assets/images/family_clay_unboxing_1797493469095.jpg" alt="Collector unboxing moment 1" loading="lazy" decoding="async" className="w-full h-full object-cover filter sepia-[0.08]" />
              </div>
              <div className="flex items-center gap-1 text-[#A65F4F]">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-body text-sm text-[#39271F] italic leading-relaxed">
                &ldquo;Receiving the Marigold Terracotta Clay Cuff felt like unboxing a family heirloom. Knowing nobody else in the world wears this exact piece makes it priceless.&rdquo;
              </p>
              <div className="pt-2 border-t border-dashed border-[#D6C6AE]">
                <p className="font-serif font-semibold text-[#39271F] text-base">Aarohi Mehta</p>
                <p className="font-script text-xl text-[#A65F4F]">Mumbai, India · Collector since 2024</p>
              </div>
            </div>

            <div data-journey-stop="family-2" data-journey-group="family" className="scrapbook-note p-6 rounded-xl space-y-4 rotate-[0.8deg]">
              <div className="washi-tape" aria-hidden="true" />
              <div className="aspect-[4/3] rounded overflow-hidden bg-[#F3EBDD] border border-[#D6C6AE]">
                <img src="/src/assets/images/calligraphy_wax_seal_1797413812895.jpg" alt="Collector unboxing moment 2" loading="lazy" decoding="async" className="w-full h-full object-cover filter sepia-[0.08]" />
              </div>
              <div className="flex items-center gap-1 text-[#A65F4F]">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-body text-sm text-[#39271F] italic leading-relaxed">
                &ldquo;The botanical journal set arrived in Tokyo packed in exquisite mulberry paper. The handmade rag paper texture is pure vintage poetry.&rdquo;
              </p>
              <div className="pt-2 border-t border-dashed border-[#D6C6AE]">
                <p className="font-serif font-semibold text-[#39271F] text-base">Kenji Takahashi</p>
                <p className="font-script text-xl text-[#A65F4F]">Tokyo, Japan · Collector since 2025</p>
              </div>
            </div>

            <div data-journey-stop="family-3" data-journey-group="family" className="scrapbook-note p-6 rounded-xl space-y-4 rotate-[-0.4deg]">
              <div className="washi-tape" aria-hidden="true" />
              <div className="aspect-[4/3] rounded overflow-hidden bg-[#F3EBDD] border border-[#D6C6AE]">
                <img src="/src/assets/images/story_artisan_workshop_1797402985487.jpg" alt="Collector unboxing moment 3" loading="lazy" decoding="async" className="w-full h-full object-cover filter sepia-[0.08]" />
              </div>
              <div className="flex items-center gap-1 text-[#A65F4F]">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="font-body text-sm text-[#39271F] italic leading-relaxed">
                &ldquo;The sculptural terracotta candle fills my room with the most grounding vetiver aroma. Unmatched nostalgic elegance and family warmth.&rdquo;
              </p>
              <div className="pt-2 border-t border-dashed border-[#D6C6AE]">
                <p className="font-serif font-semibold text-[#39271F] text-base">Clara Dupont</p>
                <p className="font-script text-xl text-[#A65F4F]">Singapore · Collector since 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RETIRED VAULT / SOLD ARCHIVE SECTION (Max 3 Fonts: Cormorant Garamond, Lora, Allura) */}
      <section id="archive" className="relative overflow-x-clip py-14 sm:py-22 px-4 sm:px-10 lg:px-16 max-w-7xl mx-auto">
        <ScrapbookCornerScraps variant="archive" />

        <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-12 border-b border-dashed border-[#A65F4F]/35 pb-5 sm:pb-6 bg-[#F3EBDD]/90 px-2">
          <div>
            <span className="font-script text-3xl sm:text-4xl text-[#A65F4F] block">Retired Creations</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#39271F] mt-1 tabular-nums">
              The Retired Vault ({soldCount})
            </h2>
          </div>
          <p className="font-body text-xs sm:text-sm text-[#51453D] max-w-md leading-relaxed">
            Every creation below was crafted once, acquired by a collector, and permanently retired into our brand history.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6 relative z-20">
          {products.filter(p => p.status === 'sold').map((product, idx) => (
            <div
              key={product.id}
              data-journey-stop={`archive-${product.id}`}
              data-journey-group="archive"
              onClick={() => setSelectedProduct(product)}
              className={`polaroid-card opacity-90 cursor-pointer group ${idx % 2 === 0 ? 'rotate-[-0.6deg]' : 'rotate-[0.6deg]'}`}
            >
              <div className="aspect-[4/3] rounded overflow-hidden mb-2.5 bg-[#39271F] relative border border-[#D6C6AE]">
                <img src={product.images[0]} alt={product.title} loading="lazy" decoding="async" className="w-full h-full object-cover grayscale-[45%] brightness-80 group-hover:scale-105 transition-transform duration-500" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="border border-[#F3EBDD]/80 bg-[#39271F]/85 text-[#F3EBDD] font-serif text-[9px] sm:text-xs uppercase tracking-[0.16em] px-2.5 sm:px-3 py-1 -rotate-12 shadow">
                    Retired · Claimed
                  </span>
                </div>
              </div>
              <h4 className="font-serif text-xs sm:text-base font-semibold text-[#39271F] line-clamp-1">{product.title}</h4>
              <div className="flex items-center justify-between text-[10px] sm:text-xs font-body text-[#51453D] mt-1 gap-1">
                <span className="truncate">{product.id} · 1/1</span>
                <span className="font-semibold text-[#A65F4F] tabular-nums shrink-0">{formatPrice(product.priceUSD, product.priceINR)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL JOURNEY DESTINATION MARKER */}
      <section className="pt-6 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto space-y-2.5 relative z-20">
          <div className="h-14 flex items-center justify-center">
            <div data-journey-end="true" className="w-10 h-10" aria-hidden="true" />
          </div>
          <p className="font-script text-3xl sm:text-4xl text-[#A65F4F]">
            &ldquo;You Are Our Little Treasure.&rdquo;
          </p>
          <p className="font-body text-xs text-[#51453D]">
            Every picture is a destination · From Our Hands to Your Heart ✦
          </p>
        </div>
      </section>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F3EBDD]/[0.97] border-t border-[#D6C6AE] px-3 py-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-2.5 shadow-2xl">
        <a
          href="https://wa.me/919876543210?text=Hello%20Kora%20%26%20Katha,%20I%20would%20like%20to%20enquire%20about%20a%20custom%20handmade%20treasure."
          target="_blank"
          rel="noreferrer"
          className="flex-1 py-2.5 px-2 bg-[#899477] text-[#F3EBDD] rounded-xl text-xs font-ui font-medium flex items-center justify-center gap-1.5 shadow-sm min-h-[44px] whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Atelier Concierge</span>
        </a>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex-1 py-2.5 px-2 bg-[#39271F] text-[#F3EBDD] rounded-xl text-xs font-ui font-medium flex items-center justify-center gap-1.5 shadow-sm min-h-[44px] whitespace-nowrap"
        >
          <ShoppingBag className="w-4 h-4 shrink-0 text-[#E7D9C3]" />
          <span className="tabular-nums">Bag ({cart.length})</span>
        </button>
      </div>

      {/* FOOTER / CONTACT ANCHOR (Max 3 Fonts: Cormorant Garamond, Lora, DM Sans) */}
      <footer id="contact" className="relative overflow-x-clip z-20 bg-[#39271F] text-[#F3EBDD] py-16 sm:py-20 px-6 sm:px-10 lg:px-16 border-t border-[#D6C6AE]/35">
        <ScrapbookCornerScraps variant="footer" compact />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 relative z-20">
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-3xl font-semibold text-[#FAF4EA] tracking-wide">KORA &amp; KATHA</span>
            <p className="font-body text-sm text-[#E7D9C3] leading-relaxed">
              &ldquo;Every little treasure exists only once. From Our Hands to Your Heart.&rdquo;
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#A65F4F] text-[#F3EBDD] px-5 py-2.5 rounded-full text-xs font-ui font-medium hover:bg-[#F3EBDD] hover:text-[#39271F] transition-colors shadow min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message Concierge</span>
              </a>

              <button
                type="button"
                onClick={() => setIsAdminOpen(true)}
                className="inline-flex items-center gap-1.5 bg-white/10 text-[#E7D9C3] hover:bg-white/20 px-4 py-2.5 rounded-full text-xs font-ui transition-colors min-h-[44px]"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Atelier Admin</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-ui font-medium uppercase tracking-[0.14em] text-[#FAF4EA] text-xs">Explore Atelier</h4>
            <ul className="space-y-2.5 text-[#E7D9C3] font-body text-sm">
              <li><a href="#catalogue" className="hover:text-[#FAF4EA] transition-colors">Shop All Originals</a></li>
              <li><a href="#collections" className="hover:text-[#FAF4EA] transition-colors">Curated Collections</a></li>
              <li><a href="#journey" className="hover:text-[#FAF4EA] transition-colors">Our Story &amp; Trail</a></li>
              <li><a href="#making" className="hover:text-[#FAF4EA] transition-colors">Craftsmanship</a></li>
              <li><a href="#archive" className="hover:text-[#FAF4EA] transition-colors">Retired Vault</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="font-ui font-medium uppercase tracking-[0.14em] text-[#FAF4EA] text-xs">Collector Services</h4>
            <p className="font-body text-xs text-[#E7D9C3]/90 leading-relaxed">
              Insured international dispatch packaged in archival tissue and pressed botanical stationery.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {(['USD', 'INR', 'EUR', 'JPY', 'GBP', 'SGD', 'AUD'] as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`px-2.5 py-1 rounded text-[11px] font-ui transition-colors ${
                    currency === code
                      ? 'bg-[#A65F4F] text-[#F3EBDD] font-semibold'
                      : 'bg-white/10 text-[#E7D9C3] hover:bg-white/20'
                  }`}
                >
                  {code} ({CURRENCIES[code].symbol})
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Globe className="w-3.5 h-3.5 text-[#E7D9C3]" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                className="bg-white/10 text-[#F3EBDD] font-ui text-xs px-2.5 py-1.5 rounded border border-[#D6C6AE]/30 focus:outline-none cursor-pointer"
                aria-label="Select Language"
              >
                <option value="en" className="text-[#39271F]">English (EN)</option>
                <option value="ja" className="text-[#39271F]">日本語 (JP)</option>
                <option value="ko" className="text-[#39271F]">한국어 (KR)</option>
                <option value="zh-cn" className="text-[#39271F]">简体中文</option>
                <option value="th" className="text-[#39271F]">ภาษาไทย (TH)</option>
                <option value="id" className="text-[#39271F]">Bahasa Indonesia</option>
                <option value="vi" className="text-[#39271F]">Tiếng Việt</option>
                <option value="bn" className="text-[#39271F]">বাংলা</option>
                <option value="hi" className="text-[#39271F]">हिन्दी</option>
              </select>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= MODALS & DRAWERS ================= */}

      {/* PRODUCT QUICK-VIEW MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-[#39271F]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="handmade-paper-surface rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-[#D6C6AE] relative animate-in fade-in zoom-in-95 duration-200 flex flex-col">
            <ScrapbookCornerScraps variant="modal" compact />

            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-3 sm:top-6 sm:right-6 z-30 bg-[#FAF4EA] hover:bg-[#E7D9C3] text-[#39271F] p-2 rounded-full shadow-md transition-all border border-[#D6C6AE] min-h-[42px] min-w-[42px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto p-5 pt-12 sm:p-10 relative z-20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
                <div className="polaroid-card rotate-[-0.8deg] max-w-sm mx-auto md:max-w-none w-full relative">
                  <div className="aspect-[4/3] rounded overflow-hidden bg-[#F3EBDD]">
                    <img src={selectedProduct.images[0]} alt={selectedProduct.title} className="w-full h-full object-cover filter sepia-[0.08]" />
                  </div>
                  <button
                    type="button"
                    onClick={(e) => toggleWishlist(selectedProduct.id, e)}
                    className="absolute bottom-4 right-4 p-3 bg-[#FAF4EA]/95 hover:bg-[#FAF4EA] rounded-full shadow-lg transition-transform hover:scale-105 min-h-[44px] min-w-[44px] flex items-center justify-center"
                    title="Save to Favorites"
                    aria-label="Save to Favorites"
                  >
                    <Heart className={`w-5 h-5 ${wishlist.includes(selectedProduct.id) ? 'fill-[#A65F4F] text-[#A65F4F]' : 'text-[#39271F]'}`} />
                  </button>
                  <p className="font-script text-2xl text-[#51453D] text-center mt-2">
                    {selectedProduct.id} · {selectedProduct.region}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] uppercase font-ui tracking-[0.16em] font-medium text-[#A65F4F]">
                      Archive Registry {selectedProduct.id} · {selectedProduct.category}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#39271F] mt-1">
                      {selectedProduct.title}
                    </h2>
                    <p className="font-body text-sm text-[#51453D] mt-1">
                      Handcrafted once by {selectedProduct.artisanName}
                    </p>
                  </div>

                  <div className="bg-[#39271F] text-[#F3EBDD] px-4 py-3 rounded-lg border border-[#D6C6AE]/35 font-body text-xs leading-snug">
                    {selectedProduct.status === 'available' ? (
                      <>
                        <strong className="text-[#E7D9C3] font-ui uppercase tracking-wider text-[11px] block mb-0.5">
                          Edition 1 of 1 · Strictly Unrepeatable
                        </strong>
                        Only this single physical piece exists anywhere. Once purchased, it retires permanently.
                      </>
                    ) : (
                      <>
                        <strong className="text-[#E7D9C3] font-ui uppercase tracking-wider text-[11px] block mb-0.5">
                          Permanently Retired
                        </strong>
                        This singular edition has entered a private collection and belongs to our Retired Vault.
                      </>
                    )}
                  </div>

                  <p className="font-body text-sm text-[#51453D] leading-relaxed">
                    {selectedProduct.story}
                  </p>

                  {selectedProduct.status === 'available' && (
                    <div className="bg-[#E7D9C3]/65 p-3.5 rounded-xl border border-[#D6C6AE] space-y-1.5">
                      <label className="block text-[11px] uppercase font-ui font-medium text-[#39271F] tracking-wider">
                        Personalisation / Handwritten Note
                      </label>
                      <input
                        type="text"
                        placeholder="Optional message inscribed on handmade paper..."
                        value={customNoteInput}
                        onChange={(e) => setCustomNoteInput(e.target.value)}
                        className="w-full px-3 py-2 bg-[#FAF4EA] rounded-lg text-xs font-ui text-[#39271F] border border-[#D6C6AE] focus:outline-none focus:ring-2 focus:ring-[#A65F4F]"
                      />
                    </div>
                  )}

                  <div className="space-y-1 font-body text-xs text-[#51453D] pt-1">
                    <p><strong className="text-[#39271F]">Materials:</strong> {selectedProduct.materials.join(', ')}</p>
                    <p><strong className="text-[#39271F]">Dimensions:</strong> {selectedProduct.dimensions} ({selectedProduct.weight})</p>
                  </div>

                  <div className="pt-3 border-t border-dashed border-[#D6C6AE] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-ui text-[#51453D] block tracking-wider">Sole Edition Value</span>
                      <span className="font-ui text-2xl sm:text-3xl font-semibold text-[#39271F] tabular-nums">
                        {formatPrice(selectedProduct.priceUSD, selectedProduct.priceINR)}
                      </span>
                    </div>

                    {selectedProduct.status === 'available' ? (
                      <div className="flex gap-2">
                        <a
                          href={`https://wa.me/919876543210?text=Hello%20Kora%20%26%20Katha,%20I%20would%20like%20to%20enquire%20about%20${encodeURIComponent(selectedProduct.title)}%20(${selectedProduct.id}).`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-3 bg-[#899477] text-[#F3EBDD] rounded-xl text-xs font-ui font-medium hover:bg-[#39271F] transition-colors flex items-center justify-center min-h-[44px]"
                          title="Enquire via Concierge"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            handleAddToCart(selectedProduct, customNoteInput);
                            setSelectedProduct(null);
                            setCustomNoteInput('');
                          }}
                          className="px-5 py-3 bg-[#39271F] text-[#F3EBDD] hover:bg-[#A65F4F] rounded-xl text-xs sm:text-sm font-ui font-medium transition-colors shadow-md min-h-[44px]"
                        >
                          {cart.some(i => i.product.id === selectedProduct.id) ? 'Reserved in Bag' : 'Claim 1-of-1 Piece'}
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs font-ui font-medium text-[#A65F4F] bg-[#E7D9C3] border border-[#D6C6AE] px-4 py-2 rounded-xl">
                        Retired Forever
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SHOPPING BAG DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-[#39271F]/60 backdrop-blur-sm flex justify-end">
          <div className="handmade-paper-surface w-full max-w-md h-full flex flex-col justify-between shadow-2xl border-l border-[#D6C6AE] animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-dashed border-[#D6C6AE] flex items-center justify-between bg-[#E7D9C3]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#39271F]" />
                <h3 className="font-serif text-xl font-semibold text-[#39271F]">Your Treasure Bag</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-[#F3EBDD] rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close bag"
              >
                <X className="w-5 h-5 text-[#39271F]" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <Package className="w-12 h-12 text-[#A65F4F] mx-auto stroke-1" />
                  <p className="font-body text-xs text-[#51453D] max-w-xs mx-auto">Your bag is currently empty. Every piece is strictly 1-of-1.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} className="polaroid-card p-3 flex gap-3 items-center">
                    <img src={item.product.images[0]} alt={item.product.title} className="w-16 h-16 object-cover rounded bg-[#F3EBDD]" />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase font-ui font-medium text-[#A65F4F]">{item.product.id}</span>
                      <h4 className="font-serif text-sm font-semibold text-[#39271F] line-clamp-1">{item.product.title}</h4>
                      {item.customNote && (
                        <p className="text-[10px] text-[#A65F4F] italic font-body truncate">Note: &ldquo;{item.customNote}&rdquo;</p>
                      )}
                      <p className="font-ui font-semibold text-sm text-[#39271F] mt-1 tabular-nums">
                        {formatPrice(item.product.priceUSD, item.product.priceINR)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFromCart(item.product.id)}
                      className="text-[#51453D] hover:text-[#A65F4F] p-2 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                      title="Remove"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-[#E7D9C3] border-t border-dashed border-[#D6C6AE] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-ui uppercase tracking-wider text-[#51453D]">Subtotal</span>
                  <span className="font-ui text-2xl font-semibold text-[#39271F] tabular-nums">
                    {formatPrice(
                      cart.reduce((s, i) => s + i.product.priceUSD, 0),
                      cart.reduce((s, i) => s + i.product.priceINR, 0)
                    )}
                  </span>
                </div>
                <p className="text-[11px] font-body text-[#51453D] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#A65F4F] shrink-0" />
                  Insured Worldwide Courier Dispatch
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full py-3.5 bg-[#39271F] text-[#F3EBDD] hover:bg-[#A65F4F] rounded-xl text-xs font-ui font-medium uppercase tracking-wider transition-colors shadow-lg text-center min-h-[44px]"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* WISHLIST DRAWER */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 bg-[#39271F]/60 backdrop-blur-sm flex justify-end">
          <div className="handmade-paper-surface w-full max-w-md h-full flex flex-col justify-between shadow-2xl border-l border-[#D6C6AE] animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-dashed border-[#D6C6AE] flex items-center justify-between bg-[#E7D9C3]">
              <div className="flex items-center gap-2.5">
                <Heart className="w-5 h-5 text-[#A65F4F] fill-[#A65F4F]" />
                <h3 className="font-serif text-xl font-semibold text-[#39271F] tabular-nums">Saved Favorites ({wishlist.length})</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                className="p-2 hover:bg-[#F3EBDD] rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close favorites"
              >
                <X className="w-5 h-5 text-[#39271F]" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto space-y-4">
              {wishlist.length === 0 ? (
                <div className="text-center py-20 space-y-4">
                  <Heart className="w-12 h-12 text-[#A65F4F] mx-auto stroke-1" />
                  <p className="font-body text-xs text-[#51453D] max-w-xs mx-auto">No saved favorites yet. Tap the heart icon on any piece to save it here.</p>
                </div>
              ) : (
                products.filter(p => wishlist.includes(p.id)).map((product) => (
                  <div key={product.id} className="polaroid-card p-3 flex gap-3 items-center">
                    <img src={product.images[0]} alt={product.title} className="w-16 h-16 object-cover rounded bg-[#F3EBDD]" />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase font-ui font-medium text-[#A65F4F]">{product.id}</span>
                      <h4 className="font-serif text-sm font-semibold text-[#39271F] line-clamp-1">{product.title}</h4>
                      <p className="font-ui font-semibold text-sm text-[#39271F] mt-1 tabular-nums">
                        {formatPrice(product.priceUSD, product.priceINR)}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      {product.status === 'available' && (
                        <button
                          type="button"
                          onClick={() => {
                            handleAddToCart(product);
                            toggleWishlist(product.id);
                          }}
                          className="px-3 py-1 bg-[#A65F4F] text-[#F3EBDD] rounded text-[11px] font-ui font-medium"
                        >
                          Add
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        className="text-[#51453D] hover:text-[#A65F4F] p-1 text-center text-[11px] font-ui"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-[#39271F]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="handmade-paper-surface rounded-2xl max-w-xl w-full max-h-[90vh] shadow-2xl border border-[#D6C6AE] relative overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <ScrapbookCornerScraps variant="modal" compact />

            <button
              type="button"
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-3 right-3 sm:top-6 sm:right-6 z-30 bg-[#FAF4EA] hover:bg-[#E7D9C3] text-[#39271F] p-2 rounded-full shadow border border-[#D6C6AE] min-h-[42px] min-w-[42px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center"
              aria-label="Close checkout"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto p-5 pt-12 sm:p-10 relative z-20">
              <h3 className="font-serif text-2xl font-semibold text-[#39271F] mb-1">Collector Checkout</h3>
              <p className="font-body text-xs text-[#51453D] mb-6">Enter your delivery details to claim your 1-of-1 edition.</p>

              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase font-ui font-medium text-[#39271F] mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={checkoutForm.name}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF4EA] rounded-xl text-xs font-ui text-[#39271F] border border-[#D6C6AE] focus:outline-none focus:ring-2 focus:ring-[#A65F4F]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase font-ui font-medium text-[#39271F] mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={checkoutForm.email}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF4EA] rounded-xl text-xs font-ui text-[#39271F] border border-[#D6C6AE] focus:outline-none focus:ring-2 focus:ring-[#A65F4F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase font-ui font-medium text-[#39271F] mb-1">Phone Number</label>
                    <input
                      type="text"
                      required
                      value={checkoutForm.phone}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF4EA] rounded-xl text-xs font-ui text-[#39271F] border border-[#D6C6AE] focus:outline-none focus:ring-2 focus:ring-[#A65F4F]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase font-ui font-medium text-[#39271F] mb-1">Country / Region</label>
                    <select
                      value={checkoutForm.country}
                      onChange={(e) => setCheckoutForm({ ...checkoutForm, country: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF4EA] rounded-xl text-xs font-ui text-[#39271F] border border-[#D6C6AE] focus:outline-none focus:ring-2 focus:ring-[#A65F4F]"
                    >
                      <option value="India">India</option>
                      <option value="Japan">Japan</option>
                      <option value="South Korea">South Korea</option>
                      <option value="Singapore">Singapore</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Australia">Australia</option>
                      <option value="Germany">Germany</option>
                      <option value="Other">Other International</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-ui font-medium text-[#39271F] mb-1">Delivery Address</label>
                  <textarea
                    rows={2}
                    required
                    value={checkoutForm.address}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#FAF4EA] rounded-xl text-xs font-ui text-[#39271F] border border-[#D6C6AE] focus:outline-none focus:ring-2 focus:ring-[#A65F4F]"
                  />
                </div>

                <div className="bg-[#E7D9C3] p-4 rounded-xl border border-[#D6C6AE] flex items-center justify-between">
                  <div>
                    <p className="text-xs font-ui font-semibold text-[#39271F]">Total Value</p>
                    <p className="text-[11px] font-body text-[#51453D]">Includes insured courier dispatch</p>
                  </div>
                  <span className="font-ui text-2xl font-semibold text-[#39271F] tabular-nums">
                    {formatPrice(
                      cart.reduce((s, i) => s + i.product.priceUSD, 0),
                      cart.reduce((s, i) => s + i.product.priceINR, 0)
                    )}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#39271F] text-[#F3EBDD] hover:bg-[#A65F4F] rounded-xl text-xs font-ui font-medium uppercase tracking-wider transition-colors shadow-xl flex items-center justify-center gap-2 min-h-[46px]"
                >
                  <Lock className="w-4 h-4" />
                  <span>Confirm &amp; Claim Edition</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ORDER SUCCESS MODAL */}
      {successOrder && (
        <div className="fixed inset-0 z-50 bg-[#39271F]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="handmade-paper-surface rounded-2xl max-w-lg w-full max-h-[90vh] shadow-2xl border border-[#D6C6AE] text-center relative overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <ScrapbookCornerScraps variant="modal" compact />

            <div className="overflow-y-auto p-6 sm:p-10 space-y-6 relative z-20">
              <div className="w-16 h-16 bg-[#39271F] text-[#F3EBDD] rounded-full flex items-center justify-center mx-auto shadow-lg">
                <Check className="w-8 h-8 text-[#E7D9C3]" />
              </div>

              <div>
                <span className="font-script text-3xl text-[#A65F4F] block">Edition Claimed</span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#39271F] mt-1">Your Treasure Is Reserved</h3>
                <p className="font-body text-xs text-[#51453D] mt-2">
                  Order <strong className="font-ui text-[#39271F]">{successOrder.orderId}</strong> has been confirmed and permanently retired from our active vault.
                </p>
              </div>

              <div className="bg-[#FAF4EA] p-4 rounded-xl border border-[#D6C6AE] text-left space-y-2 font-body text-xs text-[#51453D]">
                <p><strong className="text-[#39271F]">Collector:</strong> {successOrder.customerName}</p>
                <p><strong className="text-[#39271F]">Email:</strong> {successOrder.customerEmail}</p>
                <p><strong className="text-[#39271F]">Destination:</strong> {successOrder.shippingAddress}, {successOrder.country}</p>
                <div className="pt-2 border-t border-dashed border-[#D6C6AE]">
                  <p className="font-semibold text-[#39271F] mb-1">Claimed Editions:</p>
                  {successOrder.items.map(item => (
                    <p key={item.id} className="text-[11px]">· {item.title} ({item.id})</p>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSuccessOrder(null)}
                className="w-full py-3.5 bg-[#39271F] text-[#F3EBDD] hover:bg-[#A65F4F] rounded-xl text-xs font-ui font-medium uppercase tracking-wider transition-colors shadow-md min-h-[44px]"
              >
                Return to Atelier Gallery
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN DASHBOARD MODAL */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-[#39271F]/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="handmade-paper-surface rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-[#D6C6AE] relative flex flex-col">
            <ScrapbookCornerScraps variant="modal" compact />

            <button
              type="button"
              onClick={() => setIsAdminOpen(false)}
              className="absolute top-3 right-3 sm:top-6 sm:right-6 z-30 bg-[#FAF4EA] hover:bg-[#E7D9C3] text-[#39271F] p-2 rounded-full shadow border border-[#D6C6AE] min-h-[42px] min-w-[42px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center"
              aria-label="Close admin panel"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto p-5 pt-12 sm:p-10 relative z-20">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-dashed border-[#D6C6AE]">
                <div>
                  <span className="font-script text-2xl text-[#A65F4F] block">Atelier Suite</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#39271F]">Collection &amp; Vault Manager</h3>
                </div>
                <div className="flex gap-2 font-ui text-xs tabular-nums">
                  <span className="bg-[#39271F] text-[#F3EBDD] px-3 py-1.5 rounded-xl font-medium">
                    Total: {products.length}
                  </span>
                  <span className="bg-[#A65F4F] text-[#F3EBDD] px-3 py-1.5 rounded-xl font-medium">
                    Retired: {soldCount}
                  </span>
                </div>
              </div>

              <div className="space-y-8">
                {/* Editable Announcement Bar Control */}
                <div className="bg-[#FAF4EA] p-5 rounded-xl border border-[#D6C6AE] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif text-lg font-semibold text-[#39271F]">Announcement Banner Copy</h4>
                    <button
                      type="button"
                      onClick={() => {
                        setAnnouncementText(DEFAULT_ANNOUNCEMENT);
                        setIsAnnouncementVisible(true);
                      }}
                      className="text-xs font-ui text-[#A65F4F] hover:underline"
                    >
                      Reset Default
                    </button>
                  </div>
                  <input
                    type="text"
                    value={announcementText}
                    onChange={(e) => {
                      setAnnouncementText(e.target.value);
                      if (!isAnnouncementVisible) setIsAnnouncementVisible(true);
                    }}
                    placeholder="Enter top announcement copy..."
                    className="w-full px-3.5 py-2.5 bg-[#F3EBDD] rounded-xl text-xs font-ui text-[#39271F] border border-[#D6C6AE]"
                  />
                </div>

                {/* Add New Product Form */}
                <div className="bg-[#FAF4EA] p-6 rounded-xl border border-[#D6C6AE] space-y-4">
                  <h4 className="font-serif text-xl font-semibold text-[#39271F] flex items-center gap-2">
                    <Plus className="w-5 h-5 text-[#A65F4F]" />
                    <span>List New 1-of-1 Treasure</span>
                  </h4>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.currentTarget as HTMLFormElement;
                      const formData = new FormData(form);
                      const newProd: Product = {
                        id: `KK-TREASURE-${Math.floor(100 + Math.random() * 900)}`,
                        title: formData.get('title') as string,
                        category: formData.get('category') as Category,
                        priceUSD: Number(formData.get('priceUSD')),
                        priceINR: Number(formData.get('priceUSD')) * 83.5,
                        images: [formData.get('image') as string || '/src/assets/images/wax_step4_reveal_1797418015559.jpg'],
                        story: formData.get('story') as string,
                        materials: [(formData.get('materials') as string) || 'Handmade materials'],
                        dimensions: formData.get('dimensions') as string || 'Standard size',
                        weight: '350g',
                        shippingInfo: 'Insured air courier dispatch.',
                        careInstructions: 'Keep dry and away from direct sunlight.',
                        status: 'available',
                        createdAt: new Date().toISOString(),
                        artisanName: formData.get('artisanName') as string || 'Atelier Artisan',
                        region: formData.get('region') as string || 'India'
                      };
                      setProducts([newProd, ...products]);
                      form.reset();
                      showToast('New 1-of-1 piece added to the Atelier Catalogue.');
                    }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 font-ui text-xs"
                  >
                    <div>
                      <label className="block uppercase font-medium text-[#39271F] mb-1">Product Title</label>
                      <input name="title" required placeholder="e.g. Hand-sculpted Terracotta Clay Earrings" className="w-full px-3 py-2 bg-[#F3EBDD] rounded-xl border border-[#D6C6AE] min-h-[40px]" />
                    </div>
                    <div>
                      <label className="block uppercase font-medium text-[#39271F] mb-1">Category</label>
                      <select name="category" className="w-full px-3 py-2 bg-[#F3EBDD] rounded-xl border border-[#D6C6AE] min-h-[40px]">
                        <option value="Stationery & Cards">Stationery &amp; Cards</option>
                        <option value="Sculptural Candles">Sculptural Candles</option>
                        <option value="Jewellery & Art">Jewellery &amp; Art</option>
                        <option value="Curated Gift Sets">Curated Gift Sets</option>
                      </select>
                    </div>
                    <div>
                      <label className="block uppercase font-medium text-[#39271F] mb-1">Price (USD)</label>
                      <input name="priceUSD" type="number" required placeholder="120" className="w-full px-3 py-2 bg-[#F3EBDD] rounded-xl border border-[#D6C6AE] min-h-[40px]" />
                    </div>
                    <div>
                      <label className="block uppercase font-medium text-[#39271F] mb-1">Artisan Name</label>
                      <input name="artisanName" placeholder="e.g. Artisan Name" className="w-full px-3 py-2 bg-[#F3EBDD] rounded-xl border border-[#D6C6AE] min-h-[40px]" />
                    </div>
                    <div>
                      <label className="block uppercase font-medium text-[#39271F] mb-1">Region / Origin</label>
                      <input name="region" placeholder="e.g. Jaipur, Rajasthan" className="w-full px-3 py-2 bg-[#F3EBDD] rounded-xl border border-[#D6C6AE] min-h-[40px]" />
                    </div>
                    <div>
                      <label className="block uppercase font-medium text-[#39271F] mb-1">Image URL</label>
                      <input name="image" placeholder="/src/assets/images/..." className="w-full px-3 py-2 bg-[#F3EBDD] rounded-xl border border-[#D6C6AE] min-h-[40px]" />
                    </div>
                    <div className="md:col-span-3">
                      <label className="block uppercase font-medium text-[#39271F] mb-1">Product Story</label>
                      <textarea name="story" rows={2} required placeholder="Handcrafted details..." className="w-full px-3 py-2 bg-[#F3EBDD] rounded-xl border border-[#D6C6AE]" />
                    </div>
                    <div className="md:col-span-3">
                      <button type="submit" className="px-6 py-3 bg-[#39271F] text-[#F3EBDD] rounded-xl font-medium hover:bg-[#A65F4F] transition-colors min-h-[44px]">
                        Publish 1-of-1 Treasure
                      </button>
                    </div>
                  </form>
                </div>

                {/* Inventory Table */}
                <div className="bg-[#FAF4EA] p-6 rounded-xl border border-[#D6C6AE] space-y-4">
                  <h4 className="font-serif text-xl font-semibold text-[#39271F]">Inventory Status (Quantity = 1)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-ui text-xs">
                      <thead>
                        <tr className="border-b border-[#D6C6AE] text-[#51453D] uppercase text-[10px]">
                          <th className="pb-3">ID</th>
                          <th className="pb-3">Title</th>
                          <th className="pb-3">Category</th>
                          <th className="pb-3">Price</th>
                          <th className="pb-3">Status</th>
                          <th className="pb-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D6C6AE]/50">
                        {products.map(p => (
                          <tr key={p.id} className="hover:bg-[#E7D9C3]/40">
                            <td className="py-3 font-medium text-[#39271F]">{p.id}</td>
                            <td className="py-3 text-[#39271F] max-w-xs truncate">{p.title}</td>
                            <td className="py-3 text-[#51453D]">{p.category}</td>
                            <td className="py-3 font-semibold tabular-nums">{formatPrice(p.priceUSD, p.priceINR)}</td>
                            <td className="py-3">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-medium ${
                                p.status === 'available' ? 'bg-[#899477]/20 text-[#39271F]' : 'bg-[#A65F4F]/20 text-[#39271F]'
                              }`}>
                                {p.status === 'available' ? 'AVAILABLE' : 'RETIRED'}
                              </span>
                            </td>
                            <td className="py-3 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  const newStatus = p.status === 'available' ? 'sold' : 'available';
                                  setProducts(products.map(item => item.id === p.id ? { ...item, status: newStatus } : item));
                                }}
                                className="px-3 py-1.5 bg-[#E7D9C3] hover:bg-[#39271F] hover:text-[#F3EBDD] rounded-lg transition-colors font-medium text-[11px] min-h-[36px]"
                              >
                                Toggle
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
