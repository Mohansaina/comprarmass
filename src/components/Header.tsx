'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ShoppingBag, Heart, User, Menu, X, ChevronDown, AlertCircle, Calendar, Phone, Globe, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useConfigurator, DiamondShape, SettingStyle, MetalType, JewelryCategory } from '@/context/ConfiguratorContext';
import { useToast } from '@/context/ToastContext';
import DiamondShapeSvg from '@/components/DiamondShapeSvg';
import InternationalPopup from '@/components/InternationalPopup';
import AuthModal from '@/components/AuthModal';
import { useAuth } from '@/context/AuthContext';

function HeaderContent() {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { resetConfig, setCategory, setShape, setSetting, setMetal, setStep } = useConfigurator();
  const { warning } = useToast();
  const { user, openAuthModal, logout } = useAuth();
  
  const headerRef = React.useRef<HTMLDivElement>(null);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  
  // Active mega menu state
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  const closeAllMenusImmediately = () => {
    setActiveMegaMenu(null);
  };
  
  // Currency States
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [currency, setCurrency] = useState('EU / EUR');

  const formatPrice = (amount: number) => {
    const symbol = {
      'AE / AED': 'AED ',
      'GB / GBP': '£',
      'US / USD': '$',
      'EU / EUR': '€',
      'IN / INR': '₹',
    }[currency] || '$';

    const rate = {
      'AE / AED': 3.67,
      'GB / GBP': 0.78,
      'US / USD': 1.0,
      'EU / EUR': 0.92,
      'IN / INR': 83.5,
    }[currency] || 1.0;

    const converted = amount * rate;
    return `${symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Booking Modal States
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('11:00 AM');
  const [bookingType, setBookingType] = useState('Showroom Visit');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const categoryParam = searchParams ? searchParams.get('category')?.toLowerCase() : null;

  React.useEffect(() => {
    const saved = localStorage.getItem('currency');
    if (saved) setCurrency(saved);

    const handleCurrencyChange = () => {
      const updated = localStorage.getItem('currency');
      if (updated) setCurrency(updated);
    };

    const handleOpenBooking = () => setIsBookingModalOpen(true);
    const handleOpenCart = () => setIsCartOpen(true);
    
    window.addEventListener('currency-change', handleCurrencyChange);
    window.addEventListener('open-booking-modal', handleOpenBooking);
    window.addEventListener('open-cart-drawer', handleOpenCart);

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMegaMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      window.removeEventListener('currency-change', handleCurrencyChange);
      window.removeEventListener('open-booking-modal', handleOpenBooking);
      window.removeEventListener('open-cart-drawer', handleOpenCart);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close menus on successful page/query transitions
  React.useEffect(() => {
    closeAllMenusImmediately();
  }, [pathname, searchParams]);

  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleConfiguratorNav = (options: {
    category?: JewelryCategory;
    shape?: DiamondShape;
    setting?: SettingStyle;
    metal?: MetalType;
    step?: number;
  }) => {
    resetConfig();
    if (options.category) setCategory(options.category);
    if (options.shape) setShape(options.shape);
    if (options.setting) setSetting(options.setting);
    if (options.metal) setMetal(options.metal);
    if (options.step) setStep(options.step);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingEmail || !bookingDate) {
      warning("Please fill in all required fields.");
      return;
    }
    setBookingSuccess(true);
    setTimeout(() => {
      // Auto close modal after successful booking
      setBookingSuccess(false);
      setIsBookingModalOpen(false);
      // Reset form
      setBookingName('');
      setBookingEmail('');
      setBookingDate('');
    }, 4000);
  };

  // Navigation tab highlights based on path and query parameters
  const isEngagementActive = pathname.startsWith('/engagement-rings') || (pathname === '/products' && categoryParam === 'engagement rings');
  const isWeddingActive = pathname === '/products' && categoryParam === 'wedding bands';
  const isEternityActive = pathname === '/products' && categoryParam === 'rings';
  const isGemstonesActive = pathname === '/products' && categoryParam === 'custom';
  const isDiamondsActive = pathname.startsWith('/diamonds');
  const isBespokeActive = pathname === '/configurator';

  const isJewelleryActive = pathname === '/products' && 
    categoryParam !== 'wedding bands' && 
    categoryParam !== 'rings' && 
    categoryParam !== 'engagement rings' && 
    categoryParam !== 'custom';

  return (
    <>
      {/* Top Banner Utility & Trust Bar */}
      <div className="w-full bg-[#121212] text-[#e7d3a2] text-[10px] sm:text-[11px] py-2 px-4 border-b border-gold/20 z-50 relative font-sans tracking-wider uppercase">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-1.5 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="font-semibold text-gold-200">Comprar Más Jewellers & Apparel</span>
            <span className="text-neutral-500 hidden md:inline">•</span>
            <span className="hidden md:inline text-neutral-300">Mayfair Atelier • Bespoke Commissions • Custom Grillz • GIA Diamonds</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <a 
              href="https://www.instagram.com/comprarmas_official/?hl=en#" 
              target="_blank" 
              rel="noreferrer" 
              className="text-gold-400 hover:text-gold-200 transition-colors flex items-center gap-1 font-bold"
            >
              <span>@comprarmas_official</span>
              <span className="text-[9px] bg-gold-500/20 text-gold-300 px-1.5 py-0.2 rounded">1,870+ Collectors</span>
            </a>
          </div>
        </div>
      </div>

      <header ref={headerRef} className="sticky top-0 z-40 bg-[#fcfbf9]/80 backdrop-blur-xl border-b border-gold-400/20 transition-all duration-500 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* DESKTOP TWO-ROW HEADER LAYOUT */}
          <div className="hidden lg:flex flex-col">
            
            {/* ROW 1: Logo & Actions */}
            <div className="flex justify-between items-center py-2.5 border-b border-gold-300/15 min-h-[96px]">
              
              {/* Left Side: Currency & Help */}
              <div className="flex items-center space-x-6 w-1/3">
                
                {/* Currency dropdown selector */}
                <div className="relative">
                  <button 
                    onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                    className="flex items-center gap-1.5 text-[10px] tracking-widest font-sans font-semibold text-neutral-600 hover:text-gold-600 transition-colors uppercase cursor-pointer"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    {currency}
                    <ChevronDown className="h-3 w-3" />
                  </button>
                  {isCurrencyDropdownOpen && (
                    <div className="absolute left-0 mt-2.5 w-36 bg-[#fcfbf9] border border-gold/20 shadow-xl py-1.5 z-50 text-[10px] tracking-widest font-sans font-medium uppercase rounded-lg">
                      {['AE / AED', 'GB / GBP', 'US / USD', 'EU / EUR', 'IN / INR'].map((cur) => (
                        <button
                          key={cur}
                          onClick={() => {
                            setCurrency(cur);
                            localStorage.setItem('currency', cur);
                            window.dispatchEvent(new Event('currency-change'));
                            setIsCurrencyDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-gold-50 hover:text-gold-600 transition-colors flex justify-between items-center cursor-pointer"
                        >
                          {cur}
                          {currency === cur && <Check className="h-3 w-3 text-gold-600" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Need Help link */}
                <a 
                  href="https://wa.me/" 
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-[10px] tracking-widest font-sans font-semibold text-neutral-600 hover:text-gold-600 transition-colors uppercase"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Need Help?
                </a>
              </div>

              {/* Center Brand Logo (Full Circular Badge) */}
              <div className="flex flex-col items-center justify-center flex-shrink-0">
                <Link href="/" className="flex flex-col items-center group py-0.5">
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-gold-400/70 shadow-xl group-hover:scale-105 group-hover:border-gold-500 transition-all duration-300 bg-black flex items-center justify-center p-0.5">
                    <img 
                      src="/assets/images/comprarmas_logo.png" 
                      alt="Comprar Más - When Purchasing Your Jewellery" 
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </Link>
              </div>

              {/* Right Side: Appointment Booking & Icons */}
              <div className="flex items-center justify-end space-x-6 w-1/3">
                
                {/* Search Bar Input Form */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const target = e.currentTarget.elements.namedItem('search') as HTMLInputElement;
                    if (target?.value.trim()) {
                      router.push(`/products?search=${encodeURIComponent(target.value.trim())}`);
                    }
                  }}
                  className="relative hidden xl:flex items-center"
                >
                  <input
                    type="text"
                    name="search"
                    placeholder="Search Fine Jewelry..."
                    className="border border-gold/15 bg-[#fafbf9]/50 rounded-full py-1 pl-3 pr-8 text-[9px] font-sans tracking-wider w-40 focus:outline-none focus:border-gold-500 transition-all placeholder-neutral-400"
                  />
                  <button type="submit" className="absolute right-2 text-neutral-400 hover:text-gold-600 transition-colors">
                    <svg className="h-3 w-3 stroke-[1.8]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </button>
                </form>

                {/* Book Appointment button */}
                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="flex items-center gap-1.5 text-[10px] tracking-widest font-sans font-semibold text-neutral-600 hover:text-gold-600 transition-colors uppercase"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book an Appointment
                </button>

                {/* Account / User */}
                {user ? (
                  <div className="relative">
                    <button
                      onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                      className="flex items-center gap-1.5 text-[10px] tracking-widest font-sans font-bold text-gold-700 hover:text-gold-600 transition-colors uppercase bg-gold-50/60 border border-gold-300/40 px-2.5 py-1 rounded-full"
                    >
                      <User className="h-3.5 w-3.5 text-gold-600" />
                      <span>Hi, {user.name.split(' ')[0]}</span>
                      <ChevronDown className="h-3 w-3" />
                    </button>

                    {isUserDropdownOpen && (
                      <div className="absolute right-0 mt-2.5 w-44 bg-[#fcfbf9] border border-gold/20 shadow-xl py-1.5 z-50 text-[10px] tracking-widest font-sans font-semibold uppercase rounded-lg">
                        <Link
                          href="/profile"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-gold-50 hover:text-gold-600 text-neutral-700 transition-colors"
                        >
                          Account Profile
                        </Link>
                        <Link
                          href="/profile?tab=orders"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-gold-50 hover:text-gold-600 text-neutral-700 transition-colors"
                        >
                          Order History
                        </Link>
                        <Link
                          href="/profile?tab=wishlist"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-gold-50 hover:text-gold-600 text-neutral-700 transition-colors"
                        >
                          Saved Wishlist
                        </Link>
                        <button
                          onClick={() => {
                            logout();
                            setIsUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 border-t border-neutral-100 transition-colors"
                        >
                          Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => openAuthModal('login')}
                    className="text-neutral-700 hover:text-gold-500 transition-colors p-1 flex items-center gap-1.5 text-[10px] uppercase font-semibold tracking-wider"
                    title="Sign In / Sign Up"
                  >
                    <User className="h-4.5 w-4.5" />
                    <span className="hidden xl:inline">Sign In</span>
                  </button>
                )}

                {/* Wishlist */}
                <Link 
                  href="/profile?tab=wishlist" 
                  className="text-neutral-700 hover:text-gold-500 transition-colors p-1 relative"
                  title="Wishlist"
                >
                  <Heart className="h-4.5 w-4.5" />
                </Link>

                {/* Cart Bag */}
                <button 
                  onClick={() => setIsCartOpen(true)}
                  className="text-neutral-700 hover:text-gold-500 transition-colors p-1 relative"
                  title="Shopping Bag"
                >
                  <ShoppingBag className="h-4.5 w-4.5" />
                  {totalItemsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-gold-500 text-white text-[8px] font-semibold w-4 h-4 rounded-full flex items-center justify-center border border-[#fcfbf9]">
                      {totalItemsCount}
                    </span>
                  )}
                </button>
              </div>

            </div>

            {/* ROW 2: Comprar Más 8 Core Services Navigation Bar */}
            <nav className="flex justify-center items-center space-x-6 xl:space-x-8 text-[11px] font-sans font-semibold tracking-widest uppercase py-3.5 relative">

              {/* 1. Commissions */}
              <Link
                href="/services#commissions"
                onClick={closeAllMenusImmediately}
                className="hover:text-gold-500 transition-colors py-1 text-neutral-800 hover:scale-102"
              >
                Commissions
              </Link>

              {/* 2. Custom Pieces */}
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveMegaMenu(activeMegaMenu === 'custom' ? null : 'custom');
                  }}
                  className={`hover:text-gold-500 transition-colors py-1 flex items-center gap-1.5 cursor-pointer ${
                    activeMegaMenu === 'custom' ? 'text-gold-500 font-bold border-b border-gold-500/80 pb-0.5' : 'text-neutral-800'
                  }`}
                >
                  <span>Custom Pieces</span>
                  <ChevronDown className={`h-3 w-3 transition-transform ${activeMegaMenu === 'custom' ? 'rotate-180 text-gold-600' : 'opacity-50'}`} />
                </button>

                {activeMegaMenu === 'custom' && (
                  <div
                    className="fixed left-0 right-0 z-[200] glass-panel border-t border-b border-gold-500/20 shadow-2xl py-8 px-6 animate-menu-slide-down"
                    style={{ top: '130px' }}
                  >
                    <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
                      {/* COL 1: 3D CAD Builder & Bespoke Atelier (col-span-4) */}
                      <div className="col-span-4 space-y-4">
                        <h3 className="font-serif text-[11px] uppercase tracking-widest text-neutral-900 border-b border-gold/10 pb-2 font-bold flex items-center gap-2">
                          3D CAD Configurator
                        </h3>
                        <div className="flex flex-col space-y-2">
                          <Link
                            href="/configurator"
                            onClick={closeAllMenusImmediately}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gold-50/50 group transition-all text-left"
                          >
                            <div className="w-8 h-8 bg-neutral-900 text-gold-400 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-xs font-mono">
                              CAD
                            </div>
                            <div>
                              <p className="text-[11px] font-bold text-neutral-900 group-hover:text-gold-600">Virtual Assembly Builder</p>
                              <p className="text-[10px] text-neutral-400 font-normal">Design custom rings, pendants & bands in real-time</p>
                            </div>
                          </Link>
                          <Link
                            href="/services#commissions"
                            onClick={closeAllMenusImmediately}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gold-50/50 group transition-all text-left"
                          >
                            <div className="w-8 h-8 bg-gold-50 text-gold-600 border border-gold-300/40 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-mono font-bold">
                              VIP
                            </div>
                            <div>
                              <p className="text-[11px] font-bold text-neutral-900 group-hover:text-gold-600">Bespoke Design Inquiry</p>
                              <p className="text-[10px] text-neutral-400 font-normal">Upload sketches & custom motifs for 3D wax printing</p>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* COL 2: Custom Signature Drops (col-span-4) */}
                      <div className="col-span-4 space-y-4">
                        <h3 className="font-serif text-[11px] uppercase tracking-widest text-neutral-900 border-b border-gold/10 pb-2 font-bold flex items-center gap-2">
                          Signature Custom Pieces
                        </h3>
                        <div className="grid grid-cols-2 gap-2 text-left">
                          {[
                            { name: 'VVS Skull Pendants', href: '/products?category=pendants' },
                            { name: 'Miami Cuban Links', href: '/products?category=necklaces' },
                            { name: '3D Nameplates', href: '/products?category=pendants' },
                            { name: 'Iced Baguette Rings', href: '/products?category=rings' },
                            { name: 'Tennis Bracelets', href: '/products?category=bracelets' },
                            { name: 'Royal Chronographs', href: '/products?category=custom' },
                          ].map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              onClick={closeAllMenusImmediately}
                              className="py-1.5 px-2.5 rounded-lg hover:bg-gold-50 text-neutral-700 hover:text-gold-600 text-[11px] font-medium transition-colors"
                            >
                              • {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* COL 3: Showcase Banner (col-span-4) */}
                      <div className="col-span-4">
                        <div className="relative rounded-xl overflow-hidden shadow-lg border border-gold/20 aspect-[16/10] flex flex-col justify-end p-5 bg-neutral-950 text-white">
                          <img
                            src="/assets/images/495796722_17855245344426391_1865744983267983749_n.jpg"
                            alt="Custom Skull Pendant"
                            className="absolute inset-0 w-full h-full object-cover opacity-80"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                          <div className="relative z-10 space-y-1 text-left">
                            <span className="text-[9px] font-mono tracking-widest text-gold-400 uppercase font-bold">In-House Atelier</span>
                            <h4 className="font-serif text-sm text-white uppercase font-bold">Microscope Hand-Set VVS Diamonds</h4>
                            <Link
                              href="/services#commissions"
                              onClick={closeAllMenusImmediately}
                              className="inline-block pt-1 text-[10px] text-gold-300 font-bold uppercase tracking-wider hover:underline"
                            >
                              Start Custom Order →
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Grillz */}
              <Link
                href="/grillz"
                onClick={closeAllMenusImmediately}
                className={`hover:text-gold-500 transition-colors py-1 ${
                  pathname === '/grillz' ? 'text-gold-500 font-bold border-b border-gold-500/80 pb-0.5' : 'text-neutral-800'
                }`}
              >
                Grillz
              </Link>

              {/* 4. Repairs */}
              <Link
                href="/services#repairs"
                onClick={closeAllMenusImmediately}
                className="hover:text-gold-500 transition-colors py-1 text-neutral-800"
              >
                Repairs
              </Link>

              {/* 5. Stone Replacement */}
              <Link
                href="/services#stone-replacement"
                onClick={closeAllMenusImmediately}
                className="hover:text-gold-500 transition-colors py-1 text-neutral-800"
              >
                Stone Replacement
              </Link>

              {/* 6. Retail */}
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveMegaMenu(activeMegaMenu === 'retail' ? null : 'retail');
                  }}
                  className={`hover:text-gold-500 transition-colors py-1 flex items-center gap-1.5 cursor-pointer ${
                    pathname === '/products' || activeMegaMenu === 'retail' ? 'text-gold-500 font-bold border-b border-gold-500/80 pb-0.5' : 'text-neutral-800'
                  }`}
                >
                  <span>Retail</span>
                  <ChevronDown className={`h-3 w-3 transition-transform ${activeMegaMenu === 'retail' ? 'rotate-180 text-gold-600' : 'opacity-50'}`} />
                </button>

                {activeMegaMenu === 'retail' && (
                  <div
                    className="fixed left-0 right-0 z-[200] glass-panel border-t border-b border-gold-500/20 shadow-2xl py-8 px-6 animate-menu-slide-down"
                    style={{ top: '130px' }}
                  >
                    <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 text-left">
                      {/* COL 1: Fine Jewelry Collections (col-span-4) */}
                      <div className="col-span-4 space-y-4">
                        <h3 className="font-serif text-[11px] uppercase tracking-widest text-neutral-900 border-b border-gold/10 pb-2 font-bold flex items-center gap-2">
                          Fine Jewelry Catalog
                        </h3>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { name: 'Cuban Link Chains', href: '/products?category=necklaces' },
                            { name: 'VVS Pendants', href: '/products?category=pendants' },
                            { name: 'Tennis Bracelets', href: '/products?category=bracelets' },
                            { name: 'Engagement Rings', href: '/engagement-rings' },
                            { name: 'Wedding Bands', href: '/products?category=wedding bands' },
                            { name: 'Solitaire Earrings', href: '/products?category=earrings' },
                          ].map((cat) => (
                            <Link
                              key={cat.name}
                              href={cat.href}
                              onClick={closeAllMenusImmediately}
                              className="py-1.5 px-2.5 rounded-lg hover:bg-gold-50 text-neutral-700 hover:text-gold-600 text-[11px] font-medium transition-colors"
                            >
                              • {cat.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* COL 2: Luxury Streetwear Apparel (col-span-4) */}
                      <div className="col-span-4 space-y-4">
                        <h3 className="font-serif text-[11px] uppercase tracking-widest text-neutral-900 border-b border-gold/10 pb-2 font-bold flex items-center gap-2">
                          Luxury Apparel Drops
                        </h3>
                        <div className="space-y-2">
                          <Link
                            href="/products"
                            onClick={closeAllMenusImmediately}
                            className="block p-3 rounded-xl bg-neutral-50 hover:bg-gold-50 border border-neutral-200/60 transition-all group"
                          >
                            <p className="text-[11px] font-bold text-neutral-900 group-hover:text-gold-600">Streetwear & Merch Collections</p>
                            <p className="text-[10px] text-neutral-500 mt-0.5">Heavyweight tees, luxury hoodies, trucker caps & limited edition streetwear.</p>
                          </Link>
                          <Link
                            href="/products"
                            onClick={closeAllMenusImmediately}
                            className="inline-flex items-center gap-1 text-[10px] font-bold text-gold-600 uppercase tracking-widest hover:underline pt-1"
                          >
                            View All Retail Drops →
                          </Link>
                        </div>
                      </div>

                      {/* COL 3: Media Card (col-span-4) */}
                      <div className="col-span-4">
                        <div className="relative rounded-xl overflow-hidden shadow-lg border border-gold/20 aspect-[16/10] flex flex-col justify-end p-5 bg-neutral-950 text-white">
                          <img
                            src="/assets/images/475824088_18090637357557056_6045718502855486264_n.jpg"
                            alt="Comprar Más Apparel & Jewelry"
                            className="absolute inset-0 w-full h-full object-cover opacity-80"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                          <div className="relative z-10 space-y-1">
                            <span className="text-[9px] font-mono tracking-widest text-gold-400 uppercase font-bold">Exclusive Drops</span>
                            <h4 className="font-serif text-sm text-white uppercase font-bold">Jewellers & Apparel Retail</h4>
                            <Link
                              href="/products"
                              onClick={closeAllMenusImmediately}
                              className="inline-block pt-1 text-[10px] text-gold-300 font-bold uppercase tracking-wider hover:underline"
                            >
                              Shop Full Storefront →
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 7. Resale */}
              <Link
                href="/services#resale"
                onClick={closeAllMenusImmediately}
                className="hover:text-gold-500 transition-colors py-1 text-neutral-800"
              >
                Resale
              </Link>

              {/* 8. Collaborations */}
              <Link
                href="/services#collabs"
                onClick={closeAllMenusImmediately}
                className="hover:text-gold-500 transition-colors py-1 text-neutral-800"
              >
                Collaborations
              </Link>

              {/* 9. Loose Diamonds */}
              <Link
                href="/diamonds"
                onClick={closeAllMenusImmediately}
                className={`hover:text-gold-500 transition-colors py-1 ${
                  pathname.startsWith('/diamonds') ? 'text-gold-500 font-bold border-b border-gold-500/80 pb-0.5' : 'text-neutral-700'
                }`}
              >
                Diamonds
              </Link>
            </nav>
          </div>

          {/* MOBILE NAVIGATION LAYOUT */}
          <div className="flex justify-between items-center h-20 lg:hidden">
            
            {/* Left: Mobile Drawer trigger */}
            <div className="flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-neutral-800 hover:text-gold-500 transition-colors p-2"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

            {/* Center Mobile Brand Logo */}
            <div className="flex-1 flex justify-center">
              <Link href="/" className="flex items-center gap-2 group">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gold-400/50 bg-black flex items-center justify-center p-0.5 shadow-md">
                  <img 
                    src="/assets/images/comprarmas_logo.png" 
                    alt="Comprar Más" 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </Link>
            </div>

            {/* Right Side Cart Action */}
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="text-neutral-700 hover:text-gold-500 transition-colors p-1.5 relative"
                title="Shopping Bag"
              >
                <ShoppingBag className="h-5 w-5" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold-500 text-white text-[9px] font-semibold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                    {totalItemsCount}
                  </span>
                )}
              </button>
            </div>

          </div>

        </div>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="relative w-4/5 max-w-sm bg-[#fcfbf9] h-full p-6 flex flex-col justify-between shadow-2xl border-r border-gold/20 animate-fade-in overflow-y-auto z-50">
            <div>
              <div className="flex justify-between items-center pb-5 border-b border-gold/15">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-gold-400/50 bg-black flex items-center justify-center p-0.5">
                    <img src="/assets/images/comprarmas_logo.png" alt="Comprar Más Logo" className="w-full h-full object-cover rounded-full" />
                  </div>
                  <div>
                    <span className="font-serif text-sm tracking-widest text-neutral-900 uppercase font-bold block">COMPRAR MÁS</span>
                    <span className="text-[7px] text-gold-600 font-sans tracking-[0.3em] uppercase block font-semibold">JEWELLERS & APPAREL</span>
                  </div>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-neutral-600 p-1 hover:text-gold-600 transition-colors">
                  <X className="h-5.5 w-5.5" />
                </button>
              </div>

              {/* Mobile Quick Action Buttons */}
              <div className="mt-5 grid grid-cols-2 gap-2">
                <Link
                  href="/grillz"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2.5 px-3 text-[9px] uppercase font-bold tracking-widest gold-gradient text-neutral-950 rounded-sm text-center shadow-xs"
                >
                  🦷 Grillz Studio
                </Link>
                <Link
                  href="/services#commissions"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2.5 px-3 text-[9px] uppercase font-bold tracking-widest border border-gold-400 text-gold-700 bg-gold-50/50 rounded-sm text-center hover:bg-gold-100/50 transition-colors"
                >
                  Commissions
                </Link>
              </div>

              <nav className="mt-6 space-y-1 text-xs font-sans tracking-widest uppercase font-medium">
                <Link
                  href="/services#commissions"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-neutral-800 py-3 border-b border-gold/10 hover:text-gold-600 transition-colors"
                >
                  <span>Commissions (Custom 3D CAD)</span>
                </Link>
                <Link
                  href="/configurator"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-neutral-800 py-3 border-b border-gold/10 hover:text-gold-600 transition-colors"
                >
                  <span>3D Configurator</span>
                </Link>
                <Link
                  href="/grillz"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-neutral-800 py-3 border-b border-gold/10 hover:text-gold-600 transition-colors font-bold text-gold-600"
                >
                  <span>Custom Grillz Studio</span>
                </Link>
                <Link
                  href="/services#repairs"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-neutral-800 py-3 border-b border-gold/10 hover:text-gold-600 transition-colors"
                >
                  <span>Repairs & Sizing</span>
                </Link>
                <Link
                  href="/services#stone-replacement"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-neutral-800 py-3 border-b border-gold/10 hover:text-gold-600 transition-colors"
                >
                  <span>Stone Replacement</span>
                </Link>
                <Link
                  href="/products"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-neutral-800 py-3 border-b border-gold/10 hover:text-gold-600 transition-colors"
                >
                  <span>Retail Storefront</span>
                </Link>
                <Link
                  href="/services#resale"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-neutral-800 py-3 border-b border-gold/10 hover:text-gold-600 transition-colors"
                >
                  <span>Resale & Valuation</span>
                </Link>
                <Link
                  href="/services#collabs"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-neutral-800 py-3 border-b border-gold/10 hover:text-gold-600 transition-colors"
                >
                  <span>Sponsorships & Collabs</span>
                </Link>
                <Link
                  href="/diamonds"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-neutral-800 py-3 border-b border-gold/10 hover:text-gold-600 transition-colors"
                >
                  <span>Loose Diamonds (GIA Vault)</span>
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-neutral-600 py-2.5 hover:text-gold-600 transition-colors text-[10px]"
                >
                  My Account & Orders
                </Link>
              </nav>
            </div>

            <div className="pt-6 border-t border-gold/15 mt-6">
              <span className="font-serif text-xs tracking-widest text-neutral-900 block font-semibold">COMPRAR MÁS JEWELLERS & APPAREL</span>
              <a href="https://www.instagram.com/comprarmas_official/?hl=en#" target="_blank" rel="noreferrer" className="text-[9.5px] text-gold-600 font-sans tracking-wider mt-1 block font-semibold hover:underline">
                @comprarmas_official • 1,870+ Followers
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-[#fcfbf9] h-full flex flex-col justify-between shadow-2xl border-l border-gold/20">
            
            {/* Header */}
            <div className="p-6 border-b border-gold/10 flex justify-between items-center bg-[#faf8f5]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-gold-500" />
                <span className="font-serif text-lg tracking-widest text-neutral-900 uppercase">Shopping Bag</span>
                <span className="text-xs text-neutral-400 font-sans font-medium">({totalItemsCount})</span>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-neutral-500 hover:text-neutral-800 transition-colors p-1">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <ShoppingBag className="h-12 w-12 text-gold-300 stroke-[1.5]" />
                  <div>
                    <p className="font-serif text-base text-neutral-800 tracking-wider">Your bag is empty</p>
                    <p className="text-xs text-neutral-400 mt-1">Explore our exclusive collections or custom craft a diamond piece.</p>
                  </div>
                  <button
                    onClick={() => { setIsCartOpen(false); resetConfig(); router.push('/configurator'); }}
                    className="mt-2 inline-block px-5 py-2.5 text-[11px] font-sans tracking-widest uppercase font-semibold gold-gradient text-white hover:gold-gradient-hover transition-all"
                  >
                    Build Custom Ring
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 pb-6 border-b border-gold/10">
                    <div className="w-20 h-20 bg-neutral-100 border border-gold/10 flex-shrink-0 flex items-center justify-center p-1">
                      <img 
                        src={item.customConfig ? (item.customConfig.diamond?.imageUrl || item.productImage || '/assets/images/500288698_1229972801842035_6145526371360903892_n.jpg') : (item.productImage || '/assets/images/500288698_1229972801842035_6145526371360903892_n.jpg')} 
                        alt="Jewelry Preview" 
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between">
                          <h4 className="font-serif text-sm tracking-wide text-neutral-900 leading-tight">
                            {item.customConfig ? `Custom ${item.customConfig.category}` : item.productTitle}
                          </h4>
                          <span className="text-xs font-semibold text-neutral-950">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                        
                        {item.customConfig ? (
                          <div className="text-[10px] text-neutral-500 font-sans mt-1 space-y-0.5">
                            <p>{item.customConfig.metal} • {item.customConfig.setting} Band • Size {item.customConfig.size}</p>
                            {item.customConfig.diamond ? (
                              <p className="text-gold-600 font-medium">
                                Stone: {item.customConfig.diamond.carat}ct {item.customConfig.diamond.shape} ({item.customConfig.diamond.color}/{item.customConfig.diamond.clarity})
                              </p>
                            ) : (
                              <p className="text-red-500 flex items-center gap-0.5"><AlertCircle className="h-3 w-3" /> No diamond attached</p>
                            )}
                          </div>
                        ) : (
                          <p className="text-[10px] text-neutral-400 font-sans mt-1">{item.diamondSpec || 'Exclusive Fine Collection'}</p>
                        )}
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        {/* Quantity Controls */}
                        <div className="flex border border-gold/20 text-xs">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-2 py-0.5 hover:bg-gold-50 text-neutral-600 transition-colors"
                          >
                            -
                          </button>
                          <span className="px-3 py-0.5 text-neutral-800 font-medium bg-[#faf8f5]">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-2 py-0.5 hover:bg-gold-50 text-neutral-600 transition-colors"
                          >
                            +
                          </button>
                        </div>
                        
                        {/* Remove */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[10px] uppercase font-sans tracking-widest text-neutral-400 hover:text-red-500 transition-colors font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Calculations */}
            {cart.length > 0 && (
              <div className="p-6 bg-[#faf8f5] border-t border-gold/20 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-neutral-500 font-sans">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-neutral-500 font-sans">
                    <span>Shipping (Insured Overnight)</span>
                    <span className="text-gold-600 font-semibold uppercase tracking-wider">Free</span>
                  </div>
                  <div className="flex justify-between text-sm text-neutral-900 font-semibold border-t border-gold/10 pt-3">
                    <span className="font-serif tracking-wider">Estimated Total</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="text-[10px] text-neutral-400 font-sans italic text-center pt-1">
                    Or {formatPrice(cartTotal / 4)}/mo interest-free with Affirm.
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 pt-2">
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="w-full text-center py-3.5 text-xs font-sans tracking-widest uppercase font-semibold gold-gradient text-white hover:gold-gradient-hover shadow-md transition-all duration-300"
                  >
                    Proceed to Checkout
                  </Link>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-full text-center py-3 text-xs font-sans tracking-widest uppercase font-semibold border border-neutral-300 text-neutral-700 hover:bg-neutral-50 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* APPOINTMENT BOOKING MODAL */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs animate-fade-in" onClick={() => setIsBookingModalOpen(false)} />
          <div className="relative w-full max-w-lg glass-panel shadow-2xl p-8 rounded-sm z-50 animate-menu-slide-down">
            
            {/* Close Button */}
            <button 
              onClick={() => setIsBookingModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-neutral-900 transition-colors p-1"
            >
              <X className="h-5.5 w-5.5" />
            </button>
 
            {bookingSuccess ? (
              <div className="py-8 text-center space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-gold-50 border border-gold-300 rounded-full flex items-center justify-center mx-auto text-gold-600">
                  <Check className="h-8 w-8 stroke-[2.5]" />
                </div>
                <h3 className="font-serif text-2xl uppercase tracking-wider text-neutral-900">Consultation Scheduled</h3>
                <div className="text-xs text-neutral-600 font-sans leading-relaxed max-w-sm mx-auto space-y-1.5">
                  <p className="font-bold">Thank you, {bookingName}.</p>
                  <p>A J&D personal concierge will review your request and reach out to you at <span className="underline">{bookingEmail}</span> with your showroom calendar invite and access instructions shortly.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="border-b border-gold-300/20 pb-4 space-y-1 text-center">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-gold-600 font-bold block">Exclusive Showroom Visit</span>
                  <h3 className="font-serif text-2xl uppercase tracking-wider text-neutral-950">Book a Private Consultation</h3>
                  <p className="text-[11px] text-neutral-400 font-sans mt-1">Schedule a showroom viewing in London or organize a virtual zoom session.</p>
                </div>
 
                <div className="space-y-4 text-xs font-sans">
                  
                  {/* Service Type Selection */}
                  <div className="grid grid-cols-2 gap-3">
                    {['Showroom Visit', 'Virtual Zoom'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setBookingType(t)}
                        className={`py-3 text-[10px] uppercase font-bold tracking-widest border transition-luxury text-center rounded-sm cursor-pointer ${
                          bookingType === t
                            ? 'border-gold-500 bg-gold-500/10 text-gold-600 shadow-sm'
                            : 'border-gold-300/30 text-neutral-500 bg-[#fdfcfb] hover:bg-gold-50/30 hover:text-neutral-800'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
 
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-[0.2em] text-neutral-400 font-bold block">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="E.g. Evelyn Vance"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      className="w-full bg-[#fdfcfb] border border-gold-300/35 rounded-sm py-3 px-4 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 text-neutral-800 tracking-wide transition-luxury placeholder:text-neutral-400"
                    />
                  </div>
 
                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] uppercase tracking-[0.2em] text-neutral-400 font-bold block">Your Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="evelyn@example.com"
                      value={bookingEmail}
                      onChange={(e) => setBookingEmail(e.target.value)}
                      className="w-full bg-[#fdfcfb] border border-gold-300/35 rounded-sm py-3 px-4 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 text-neutral-800 tracking-wide transition-luxury placeholder:text-neutral-400"
                    />
                  </div>
 
                  {/* Date and Time slots */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-[0.2em] text-neutral-400 font-bold block">Preferred Date *</label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full bg-[#fdfcfb] border border-gold-300/35 rounded-sm py-3 px-4 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 text-neutral-800 tracking-wide transition-luxury"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase tracking-[0.2em] text-neutral-400 font-bold block">Time Slot *</label>
                      <select
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full bg-[#fdfcfb] border border-gold-300/35 rounded-sm py-3 px-4 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 text-neutral-800 tracking-wide transition-luxury cursor-pointer"
                      >
                        <option value="10:00 AM">10:00 AM (Morning)</option>
                        <option value="11:00 AM">11:00 AM (Morning)</option>
                        <option value="01:00 PM">01:00 PM (Afternoon)</option>
                        <option value="03:00 PM">03:00 PM (Afternoon)</option>
                        <option value="05:00 PM">05:00 PM (Evening)</option>
                      </select>
                    </div>
                  </div>
 
                </div>
 
                <button
                  type="submit"
                  className="w-full py-4 text-xs font-sans tracking-widest uppercase font-bold gold-gradient text-white hover:gold-gradient-hover rounded-sm shadow-md hover:shadow-gold transition-luxury cursor-pointer"
                >
                  Request Concierge Consultation
                </button>
              </form>
            )}
 
          </div>
        </div>
      )}
      <AuthModal />
      <InternationalPopup />
    </>
  );
}

export default function Header() {
  return (
    <Suspense fallback={
      <header className="sticky top-0 z-40 bg-[#fcfbf9]/95 backdrop-blur-md border-b border-gold/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative h-20 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[10px] tracking-widest font-sans font-semibold text-neutral-400 uppercase">
            Loading navigation...
          </div>
        </div>
      </header>
    }>
      <HeaderContent />
    </Suspense>
  );
}
