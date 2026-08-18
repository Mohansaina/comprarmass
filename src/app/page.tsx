'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Compass, ShieldCheck, Truck, HelpCircle, ArrowRight, ChevronLeft, ChevronRight, Award, Calendar, Star, Info, Settings, Heart, Eye, Play, Crown, Smile, Wrench, Gem, ShoppingBag, Coins, Users } from 'lucide-react';
import FallingDiamonds from '@/components/FallingDiamonds';
import DiamondShapeSvg from '@/components/DiamondShapeSvg';
import { useToast } from '@/context/ToastContext';
import TrustBadges from '@/components/TrustBadges';

export default function HomePage() {
  const { success, error, warning } = useToast();
  // Client-side states
  const [currency, setCurrency] = useState('EU / EUR');
  const [products, setProducts] = useState<any[]>([]);
  const [active4C, setActive4C] = useState<'carat' | 'cut' | 'color' | 'clarity'>('carat');
  const [educationCarat, setEducationCarat] = useState<number>(1.5);
  const [educationCut, setEducationCut] = useState<'ideal' | 'fair'>('ideal');
  const [educationColor, setEducationColor] = useState<string>('D');
  const [educationClarity, setEducationClarity] = useState<string>('VS2');
  const [lookbookIdx, setLookbookIdx] = useState<number>(0);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  // Editorial Multi-Banner Hero Configuration across Comprar Más core offerings
  const heroSlides = [
    {
      titleLine1: 'COMPRAR MÁS',
      titleLine2: 'BESPOKE COMMISSIONS',
      desc: 'Handcrafted in solid 10k/14k/18k gold & VVS diamonds with 3D CAD modeling & custom molds.',
      primaryBtn: { text: 'START COMMISSION', href: '/services#commissions' },
      image: '/assets/images/495796722_17855245344426391_1865744983267983749_n.jpg'
    },
    {
      titleLine1: 'CUSTOM GOLD & DIAMOND',
      titleLine2: 'GRILLZ STUDIO',
      desc: 'Single caps, 6pc, 8pc, and full iced-out diamond honeycomb sets molded for a precision fit.',
      primaryBtn: { text: 'CUSTOMIZE GRILLZ', href: '/grillz' },
      image: '/assets/images/503545241_17862149031426391_761653760876830438_n.jpg'
    },
    {
      titleLine1: 'SOLID 18K GOLD',
      titleLine2: 'CUBAN & TENNIS CHAINS',
      desc: 'Heavy hand-polished Miami Cuban links, baguette diamond custom locks, and fluid tennis chains.',
      primaryBtn: { text: 'SHOP CHAINS', href: '/products?category=necklaces' },
      image: '/assets/images/495915671_1751273732121557_3256046164248814030_n.jpg'
    },
    {
      titleLine1: 'BENCH RESTORATION &',
      titleLine2: 'STONE REPLACEMENT',
      desc: 'Laser welding, prong rebuilding, seamless ring resizing, and exact GIA diamond color matching.',
      primaryBtn: { text: 'REQUEST REPAIR', href: '/services#repairs' },
      image: '/assets/images/504000704_17861519862426391_4303839881974050014_n.jpg'
    },
    {
      titleLine1: 'FINE JEWELRY &',
      titleLine2: 'LUXURY APPAREL DROPS',
      desc: 'Exclusive retail collections, certified diamond rings, and signature limited streetwear apparel.',
      primaryBtn: { text: 'EXPLORE RETAIL', href: '/products' },
      image: '/assets/images/475824088_18090637357557056_6045718502855486264_n.jpg'
    }
  ];

  const [heroSlideIdx, setHeroSlideIdx] = useState<number>(0);
  const touchStartXRef = React.useRef<number | null>(null);
  const touchStartYRef = React.useRef<number | null>(null);

  // Auto-advance hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartXRef.current;
    const diffY = e.changedTouches[0].clientY - touchStartYRef.current;

    // Only swipe if horizontal drag > 50px AND horizontal movement > vertical scrolling
    if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
      if (diffX > 0) {
        setHeroSlideIdx((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
      } else {
        setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length);
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: newsletterEmail }),
      });

      const data = await response.json();

      if (response.ok) {
        if (response.status === 200) {
          warning(data.message || 'You are already subscribed!');
        } else {
          setNewsletterSubscribed(true);
          success(data.message || 'Successfully subscribed!');
          setNewsletterEmail('');
          setTimeout(() => {
            setNewsletterSubscribed(false);
          }, 5000);
        }
      } else {
        error(data.error || 'Failed to subscribe. Please try again.');
      }
    } catch (err) {
      console.error('Newsletter subscription error:', err);
      error('Failed to connect to the server.');
    }
  };

  // Sync currency from local storage
  useEffect(() => {
    const savedCurrency = localStorage.getItem('currency');
    if (savedCurrency) setCurrency(savedCurrency);

    const handleCurrencyChange = () => {
      const updated = localStorage.getItem('currency') || 'EU / EUR';
      setCurrency(updated);
    };
    window.addEventListener('currency-change', handleCurrencyChange);

    // Fetch featured products
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      })
      .catch(e => console.error("Failed to load products on homepage:", e));

    // Scroll reveal intersection observer.
    // Opting in from JS means sections render visible for no-JS/failed-hydration
    // rather than being stranded at opacity 0.
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll('.reveal-on-scroll'));
    let observer: IntersectionObserver | undefined;

    if (prefersReducedMotion) {
      elements.forEach((el) => el.classList.add('active'));
    } else {
      root.classList.add('js-reveal');

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      );

      elements.forEach((el) => observer!.observe(el));
    }

    return () => {
      window.removeEventListener('currency-change', handleCurrencyChange);
      observer?.disconnect();
    };
  }, []);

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

  const handleBookAppointment = () => {
    window.dispatchEvent(new Event('open-booking-modal'));
  };

  // Categories gallery config across diverse item types
  const categories = [
    {
      name: 'Engagement Rings',
      desc: 'Craft your lifelong vow with premium settings.',
      path: '/engagement-rings',
      image: '/assets/images/hero_diamond_ring.png',
      featured: true,
      label: 'Signature Experience'
    },
    {
      name: 'Bespoke Rings',
      desc: 'Masterfully set fine statement pieces.',
      path: '/products?category=rings',
      image: '/assets/images/eternity_rings_banner.png',
      featured: false,
      label: 'Luxury Bands'
    },
    {
      name: 'Wedding Bands',
      desc: 'Timeless solid metal bands of commitment.',
      path: '/products?category=wedding bands',
      image: '/assets/images/hero_wedding_bands.png',
      featured: false,
      label: 'Unity Sets'
    },
    {
      name: 'Earrings & Studs',
      desc: 'Elegant hoops and brilliant studs.',
      path: '/products?category=earrings',
      image: '/assets/images/hero_earrings.png',
      featured: false,
      label: 'Brilliance Drop'
    },
    {
      name: 'Pendants & Necklaces',
      desc: 'Solid gold chains & diamond solitaire pendants.',
      path: '/products?category=necklaces',
      image: '/assets/images/hero_necklaces.png',
      featured: false,
      label: 'Heritage Chains'
    },
    {
      name: 'Tennis Bracelets',
      desc: 'Fluid VVS diamond tennis link chains.',
      path: '/products?category=bracelets',
      image: '/assets/images/hero_bracelets.png',
      featured: false,
      label: 'VVS Fluid'
    },
    {
      name: 'Custom Atelier',
      desc: 'Custom-molded CAD models & personalized items.',
      path: '/products?category=custom',
      image: '/assets/images/497435148_597443402699287_4382447146201741254_n.jpg',
      featured: false,
      label: 'CAD Castings'
    }
  ];

  // Pre-curated Editorial lookbooks
  const lookbooks = [
    {
      title: 'The Starlight Suite',
      desc: 'An assembly inspired by the night skies of Mayfair. Contains classic solitaire structures combined with stellar micro-stud earrings.',
      carat: '2.5ct Center',
      metal: 'Platinum 950',
      price: 18400,
      image: '/assets/images/500288698_1229972801842035_6145526371360903892_n.jpg',
      tag: 'Classic Romance'
    },
    {
      title: 'The Royal Mayfair Set',
      desc: 'Designed for ultimate luxury. Features a micro-paved Halo ring setting surrounded by alternating VVS tennis link components.',
      carat: '3.2ct Center',
      metal: '18k Yellow Gold',
      price: 24900,
      image: '/assets/images/498699131_2986753871486070_5423507970220177199_n.jpg',
      tag: 'Bold Heritage'
    },
    {
      title: 'The Eternity Bond',
      desc: 'Minimalist contemporary set featuring a matched pair of twisted eternity bands and elegant channel-set diamond necklaces.',
      carat: '1.8ct Total',
      metal: '18k Rose Gold',
      price: 13200,
      image: '/assets/images/500666499_1439534170548062_7134822271212927486_n.jpg',
      tag: 'Modern Unity'
    }
  ];

  // Heritage Timeline Milestones
  const milestones = [
    { year: '1998', title: 'Atelier Foundation', desc: 'Opened our first bespoke casting bench workshop in Mayfair, London, servicing exclusive local commission requests.' },
    { year: '2008', title: 'GIA Vault Integration', desc: 'Pioneered direct access routing to international diamond indexes, bringing transparent dealer pricing to retail clients.' },
    { year: '2018', title: 'Ethical Alloys Covenant', desc: 'Shifted 100% of setting casting lines to use recycled luxury metals and verified carbon-neutral lab diamond grow centers.' },
    { year: '2026', title: 'Bespoke Configurator Launch', desc: 'Introduced our live high-fidelity virtual ring assembly system, allowing customers to design and preview pieces instantly.' }
  ];

  // Master Artisans Spotlights
  const artisans = [
    { name: 'Marcus Vance', role: 'Head of Stone Setting', quote: 'A diamond is only as good as the setting. We hand-microscope each claw to ensure light refractions are perfectly balanced.', specialty: 'Pavé & Cathedral' },
    { name: 'Sophia Sterling', role: 'Lead CAD Sculptor', quote: 'Designing custom jewelry is like building micro-architecture. We balance structural integrity with pure aesthetic grace.', specialty: '3D Modeling & Wax Casts' }
  ];

  return (
    <div className="space-y-16 sm:space-y-20 pb-20 bg-[#faf9f6]">
      
      {/* ========================================== */}
      {/* 1. HIGH-FASHION LUXURY HERO SLIDESHOW BANNER */}
      {/* ========================================== */}
      <section 
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full min-h-[300px] sm:h-[40vh] sm:min-h-[330px] lg:h-[42vh] lg:min-h-[360px] bg-[#1a1a1a] overflow-hidden flex items-center py-8 sm:py-0 select-none border-b border-neutral-300 group"
      >
        {/* Full-bleed background image with smooth transition between slides */}
        <div 
          key={heroSlideIdx}
          className="absolute inset-0 bg-cover bg-right sm:bg-center transition-all duration-1000 ease-in-out transform scale-100 animate-fade-in"
          style={{ backgroundImage: `url('${heroSlides[heroSlideIdx].image}')` }}
        />

        {/* Subtle dark gradient overlay on the left for maximum text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent sm:from-black/70 sm:via-black/35 z-10" />

        {/* Floating diamond particles overlay */}
        <FallingDiamonds />

        {/* Hero Content Box */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 flex items-center justify-between">
          
          <div className="space-y-2.5 sm:space-y-4 text-left max-w-lg">
            <h1 key={`title-${heroSlideIdx}`} className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white tracking-widest uppercase font-light leading-tight drop-shadow-md animate-fade-in">
              {heroSlides[heroSlideIdx].titleLine1} <br />
              <span className="font-bold tracking-widest block text-2xl sm:text-3xl lg:text-4xl mt-0.5 text-gold-300">
                {heroSlides[heroSlideIdx].titleLine2}
              </span>
            </h1>

            <p key={`desc-${heroSlideIdx}`} className="text-white/90 font-sans text-xs sm:text-sm tracking-wide font-normal max-w-md drop-shadow-sm animate-fade-in leading-relaxed">
              {heroSlides[heroSlideIdx].desc}
            </p>

            <div className="pt-1">
              <Link
                href={heroSlides[heroSlideIdx].primaryBtn.href}
                className="inline-block px-6 py-2.5 sm:px-7 sm:py-3 bg-white text-neutral-900 font-sans tracking-widest uppercase font-bold text-xs hover:bg-gold-500 hover:text-white transition-all shadow-md rounded-none text-center cursor-pointer"
              >
                {heroSlides[heroSlideIdx].primaryBtn.text}
              </Link>
            </div>
          </div>

        </div>

        {/* Left & Right Chevron Controls */}
        <button
          onClick={() => setHeroSlideIdx((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 bg-black/30 hover:bg-black/70 text-white rounded-full transition-all focus:outline-none cursor-pointer backdrop-blur-xs opacity-70 group-hover:opacity-100"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>
        <button
          onClick={() => setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 bg-black/30 hover:bg-black/70 text-white rounded-full transition-all focus:outline-none cursor-pointer backdrop-blur-xs opacity-70 group-hover:opacity-100"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        {/* Pagination Indicator Dots */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-2.5">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroSlideIdx(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                heroSlideIdx === idx ? 'bg-white w-8' : 'bg-white/40 w-2 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </section>

      {/* ========================================== */}
      {/* 1.5. TRUSTPILOT RATING TRUST BANNER       */}
      {/* ========================================== */}
      <section className="bg-white border-y border-gold-400/15 py-3.5 sm:py-4 text-center font-sans relative z-10 -mt-1">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-lg text-emerald-500 font-bold">★ ★ ★ ★ ★</span>
            <div className="text-left">
              <span className="font-serif font-bold text-neutral-900 tracking-wider block text-sm uppercase">EXCELLENT 4.9 OUT OF 5</span>
              <span className="text-[9.5px] text-neutral-400 font-semibold tracking-widest uppercase">Based on 14,820+ verified independent customer reviews</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-[9.5px] tracking-wider text-neutral-600 font-semibold uppercase">
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> 100% Secure Checkout</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Conflict-Free Diamonds</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Free Resizing & Reshapes</span>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* TRUST BADGES SECTION                      */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 reveal-on-scroll">
        <TrustBadges />
      </section>

      {/* ========================================== */}
      {/* 2. COMPRAR MÁS HIGH-FASHION ATELIER & SERVICES GALLERY */}
      {/* ========================================== */}
      <section className="py-14 sm:py-18 bg-[#09090b] border-y border-gold-500/25 relative overflow-hidden reveal-on-scroll text-white">
        {/* Subtle ambient lighting */}
        <div className="absolute top-0 left-1/3 w-[600px] h-[300px] bg-gold-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-gold-400/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8 sm:space-y-10 relative z-10">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] sm:text-[11px] tracking-[0.4em] text-gold-400 font-mono font-bold uppercase block">
              @COMPRARMAS_OFFICIAL • THE ATELIER
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl tracking-[0.14em] uppercase text-white font-light">
              Bespoke Craftsmanship & Services
            </h2>
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-2" />
            <p className="text-neutral-300 font-sans text-xs sm:text-sm tracking-wide leading-relaxed font-light pt-1 max-w-lg mx-auto">
              From one-of-a-kind 3D customiced pendants and precision dental grillz to laser bench restorations and fine GIA diamond sourcing.
            </p>
          </div>

          {/* In-House Capabilities Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 p-3 bg-neutral-900/80 border border-gold-500/20 rounded-xl text-center text-[10px] sm:text-[11px] font-sans font-semibold tracking-wider uppercase text-neutral-300">
            <span className="flex items-center justify-center gap-1.5 py-1 text-gold-300">
              <span>✨</span> In-House 3D CAD Modeling
            </span>
            <span className="flex items-center justify-center gap-1.5 py-1 text-gold-300">
              <span>🦷</span> Custom Dental Impression Kits
            </span>
            <span className="flex items-center justify-center gap-1.5 py-1 text-gold-300">
              <span>🔬</span> Microscope VVS Pave Setting
            </span>
            <span className="flex items-center justify-center gap-1.5 py-1 text-gold-300">
              <span>🛡️</span> GIA & IGI Certified Diamonds
            </span>
          </div>

          {/* 8 Visual Photographic Showcase Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              {
                num: '01',
                title: 'Commissions',
                sub: '3D CAD ATELIER',
                desc: 'Upload your sketch, logo or concept. We model in 4K 3D CAD, print in wax, and cast in solid gold.',
                action: 'Start Commission',
                link: '/services#commissions',
                image: '/assets/images/495796722_17855245344426391_1865744983267983749_n.jpg'
              },
              {
                num: '02',
                title: 'Custom Pieces',
                sub: 'VVS MICRO-PAVÉ',
                desc: 'Iced skull medallions, 3D baguette nameplates, royal pendants, and diamond-set fine jewelry.',
                action: 'Open 3D Builder',
                link: '/configurator',
                image: '/assets/images/524474771_17865858354426391_3150509920068753389_n.jpg'
              },
              {
                num: '03',
                title: 'Custom Grillz',
                sub: 'DENTAL STUDIO',
                desc: '10k/14k/18k Gold caps, deep cuts, VVS diamond dust, and honeycomb pave with home mold kit.',
                action: 'Grillz Studio',
                link: '/grillz',
                image: '/assets/images/banner_custom_grillz.jpg'
              },
              {
                num: '04',
                title: 'Repairs & Sizing',
                sub: 'LASER BENCH',
                desc: 'State-of-the-art laser welding, invisible ring resizing, clasp rebuilds, and ultrasonic mirror polish.',
                action: 'Book Repair',
                link: '/services#repairs',
                image: '/assets/images/banner_laser_repairs.jpg'
              },
              {
                num: '05',
                title: 'Stone Replacement',
                sub: 'GIA DIAMONDS',
                desc: 'Exact color/clarity matching for lost stones, microscope claw retipping, and loose diamond sourcing.',
                action: 'Replace Stone',
                link: '/services#stone-replacement',
                image: '/assets/images/banner_stone_setting.jpg'
              },
              {
                num: '06',
                title: 'Retail Storefront',
                sub: 'JEWELRY & APPAREL',
                desc: 'Solid Miami Cuban link chains, tennis necklaces, engagement rings, and luxury streetwear drops.',
                action: 'Shop Catalog',
                link: '/products',
                image: '/assets/images/495915671_1751273732121557_3256046164248814030_n.jpg'
              },
              {
                num: '07',
                title: 'Resale & Trade-In',
                sub: 'INSTANT VALUATION',
                desc: 'Guaranteed top market cash and trade-in valuations on scrap gold, loose diamonds, and luxury watches.',
                action: 'Get Valuation',
                link: '/services#resale',
                image: '/assets/images/banner_gold_resale.jpg'
              },
              {
                num: '08',
                title: 'Sponsorships',
                sub: 'VIP CONCIERGE',
                desc: 'Dedicated concierge for recording artists, music video styling, red carpet events, and talent collabs.',
                action: 'Contact Concierge',
                link: '/services#collabs',
                image: '/assets/images/475824088_18090637357557056_6045718502855486264_n.jpg'
              }
            ].map((service, idx) => (
              <Link
                key={idx}
                href={service.link}
                className="group relative h-[255px] sm:h-[275px] rounded-xl overflow-hidden border border-white/10 hover:border-gold-400/80 transition-all duration-500 shadow-xl flex flex-col justify-between p-5 cursor-pointer bg-neutral-900"
              >
                {/* Background Photography with Zoom Effect */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-108 transition-all duration-700 ease-out"
                />

                {/* Dark Luxury Gradient Overlay for crisp text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30 pointer-events-none group-hover:via-black/40 transition-colors" />

                {/* Top Row: Index Badge & Subtitle Pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="w-6 h-6 rounded-full bg-black/60 backdrop-blur-xs border border-white/20 flex items-center justify-center font-mono text-[10px] font-bold text-gold-400 group-hover:border-gold-400 group-hover:bg-gold-500 group-hover:text-black transition-all">
                    {service.num}
                  </span>
                  <span className="text-[8.5px] font-mono tracking-widest text-white/90 uppercase bg-black/60 backdrop-blur-xs border border-white/15 px-2.5 py-0.5 rounded-full group-hover:border-gold-400/60 group-hover:text-gold-300 transition-colors">
                    {service.sub}
                  </span>
                </div>

                {/* Bottom Content Area */}
                <div className="relative z-10 space-y-1.5 text-left">
                  <h3 className="font-serif text-base sm:text-lg text-white font-bold uppercase tracking-wider group-hover:text-gold-300 transition-colors drop-shadow-md">
                    {service.title}
                  </h3>

                  <p className="text-[11px] text-neutral-300 line-clamp-2 leading-relaxed font-light font-sans drop-shadow-sm">
                    {service.desc}
                  </p>

                  <div className="pt-2 flex items-center gap-1.5 text-[10px] font-sans tracking-[0.2em] font-bold uppercase text-gold-400 group-hover:text-white group-hover:translate-x-1 transition-all">
                    <span>{service.action}</span>
                    <ArrowRight className="w-3 h-3 text-gold-400 group-hover:text-white" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 4. WORLD-CLASS INTERACTIVE 4CS DIAMOND HUB */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 space-y-8 reveal-on-scroll">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[10px] sm:text-[11px] tracking-[0.4em] text-gold-600 font-mono font-bold uppercase block">
            GIA GEMMOLOGICAL LAB STANDARDS
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl tracking-[0.14em] uppercase text-neutral-900 font-light">
            The Master 4Cs Diamond Guide
          </h2>
          <div className="w-12 h-0.5 bg-gold-400 mx-auto mt-1.5" />
          <p className="text-neutral-500 font-sans text-xs sm:text-sm tracking-wide leading-relaxed font-normal pt-1 max-w-xl mx-auto">
            Interact with our optical laboratory to discover how Carat, Cut, Color, and Clarity determine a diamond's visual presence, light return, and market value.
          </p>
        </div>

        {/* 4 Interactive Pillar Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { id: 'carat' as const, num: '01', title: 'Carat Weight', metric: `${educationCarat.toFixed(2)} CT • ${(5.2 + educationCarat * 1.45).toFixed(1)}mm`, icon: '💎' },
            { id: 'cut' as const, num: '02', title: 'Cut & Fire', metric: educationCut === 'ideal' ? 'Ideal Cut • 99.4% Light Return' : 'Shallow Cut • Light Leak', icon: '✨' },
            { id: 'color' as const, num: '03', title: 'Color Grade', metric: `Grade ${educationColor} • ${educationColor === 'D' || educationColor === 'F' ? 'Colorless' : educationColor === 'G' || educationColor === 'H' ? 'Near Colorless' : 'Warm Tint'}`, icon: '🎨' },
            { id: 'clarity' as const, num: '04', title: 'Clarity Purity', metric: `Grade ${educationClarity} • ${educationClarity === 'FL' || educationClarity === 'VVS1' ? 'Flawless 10x' : '100% Eye-Clean'}`, icon: '🔍' }
          ].map(pillar => (
            <button
              key={pillar.id}
              onClick={() => setActive4C(pillar.id)}
              className={`p-4 rounded-xl text-left border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                active4C === pillar.id
                  ? 'bg-neutral-900 border-gold-400 text-white shadow-xl -translate-y-0.5'
                  : 'bg-white border-neutral-200/80 text-neutral-800 hover:border-gold-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-mono font-bold tracking-widest ${active4C === pillar.id ? 'text-gold-400' : 'text-neutral-400'}`}>
                  PILLAR {pillar.num}
                </span>
                <span className="text-base">{pillar.icon}</span>
              </div>
              <p className={`font-serif text-sm sm:text-base font-bold uppercase tracking-wider mt-1 ${active4C === pillar.id ? 'text-white' : 'text-neutral-900 group-hover:text-gold-600'}`}>
                {pillar.title}
              </p>
              <p className={`text-[10.5px] font-mono mt-0.5 ${active4C === pillar.id ? 'text-gold-300' : 'text-neutral-500'}`}>
                {pillar.metric}
              </p>
              {active4C === pillar.id && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-amber-300 to-gold-500" />
              )}
            </button>
          ))}
        </div>

        {/* Master Interactive Stage Container */}
        <div className="bg-white border border-gold-300/40 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
          
          {/* LEFT: Laboratory Interactive Simulator Canvas (col-span-6) */}
          <div className="lg:col-span-6 bg-gradient-to-b from-[#0a0a0c] via-[#101014] to-[#0a0a0c] p-6 sm:p-10 flex flex-col justify-between items-center relative text-white border-b lg:border-b-0 lg:border-r border-neutral-800 min-h-[420px]">
            
            {/* Ambient Optical Light Rays */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.15),transparent_60%)] pointer-events-none" />

            {/* Stage Eyebrow */}
            <div className="w-full flex items-center justify-between z-10 text-[9px] font-mono uppercase tracking-widest text-neutral-400">
              <span>GIA CERTIFICATION STAGE</span>
              <span className="text-gold-400 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" /> LIVE SIMULATION
              </span>
            </div>

            {/* Visual Center Canvas */}
            <div className="my-auto py-6 w-full flex flex-col items-center justify-center relative z-10">
              
              {/* 1. CARAT SIMULATION */}
              {active4C === 'carat' && (
                <div className="flex flex-col items-center justify-center animate-fade-in relative">
                  {/* Calibrated Millimeter Ring */}
                  <div 
                    className="rounded-full border border-gold-400/30 transition-all duration-300 flex items-center justify-center p-3 relative"
                    style={{ width: `${140 + educationCarat * 30}px`, height: `${140 + educationCarat * 30}px` }}
                  >
                    <div 
                      className="w-full h-full flex items-center justify-center filter drop-shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all duration-300"
                      style={{ transform: `scale(${0.65 + (educationCarat / 5) * 0.7})` }}
                    >
                      <DiamondShapeSvg shape="Round" className="w-28 h-28 text-white stroke-[1.2]" />
                    </div>
                  </div>

                  {/* Millimeter Callout Badge */}
                  <div className="mt-4 flex items-center gap-2">
                    <span className="px-3 py-1 bg-neutral-900/90 border border-gold-500/40 rounded-full font-mono text-xs font-bold text-gold-300 shadow-md">
                      {educationCarat.toFixed(2)} CT
                    </span>
                    <span className="px-2.5 py-1 bg-neutral-800/80 border border-white/10 rounded-full font-mono text-[10px] text-neutral-300">
                      ≈ {(5.2 + educationCarat * 1.45).toFixed(1)} mm Face-Up
                    </span>
                  </div>
                </div>
              )}

              {/* 2. CUT & FIRE SIMULATION */}
              {active4C === 'cut' && (
                <div className="flex flex-col items-center justify-center animate-fade-in space-y-4">
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    <div className={`w-32 h-32 ${educationCut === 'ideal' ? 'animate-[spin_25s_linear_infinite] filter drop-shadow-[0_0_30px_rgba(212,175,55,0.7)]' : 'filter brightness-75 drop-shadow-[0_0_10px_rgba(100,100,100,0.3)]'}`}>
                      <DiamondShapeSvg shape="Round" className="w-full h-full text-white stroke-[1.2]" />
                    </div>
                    {educationCut === 'ideal' && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-pulse">
                        <svg className="w-full h-full text-gold-400 stroke-[1.5]" viewBox="0 0 100 100" fill="none">
                          <line x1="50" y1="5" x2="50" y2="20" />
                          <line x1="50" y1="95" x2="50" y2="80" />
                          <line x1="5" y1="50" x2="20" y2="50" />
                          <line x1="95" y1="50" x2="80" y2="50" />
                          <line x1="18" y1="18" x2="29" y2="29" />
                          <line x1="82" y1="82" x2="71" y2="71" />
                          <line x1="82" y1="18" x2="71" y2="29" />
                          <line x1="18" y1="82" x2="29" y2="71" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEducationCut('ideal')}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase transition-all cursor-pointer ${
                        educationCut === 'ideal' ? 'bg-gold-500 text-black shadow-lg' : 'bg-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      ✓ Ideal Hearts & Arrows (99.4%)
                    </button>
                    <button
                      onClick={() => setEducationCut('fair')}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase transition-all cursor-pointer ${
                        educationCut === 'fair' ? 'bg-amber-600 text-white shadow-lg' : 'bg-neutral-800 text-neutral-400 hover:text-white'
                      }`}
                    >
                      ✕ Shallow Cut (Leakage)
                    </button>
                  </div>
                </div>
              )}

              {/* 3. COLOR SPECTRUM SIMULATION */}
              {active4C === 'color' && (
                <div className="flex flex-col items-center justify-center animate-fade-in space-y-4">
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <div className="w-28 h-28 flex items-center justify-center filter drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]">
                      <DiamondShapeSvg
                        shape="Round"
                        className={`w-full h-full transition-colors duration-500 ${
                          educationColor === 'D' ? 'text-blue-100' :
                          educationColor === 'F' ? 'text-slate-100' :
                          educationColor === 'G' || educationColor === 'H' ? 'text-amber-100/90' :
                          'text-amber-300'
                        } stroke-[1.2]`}
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {['D', 'F', 'G', 'H', 'J', 'K'].map(col => (
                      <button
                        key={col}
                        onClick={() => setEducationColor(col)}
                        className={`w-9 h-9 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                          educationColor === col
                            ? 'bg-gold-500 text-black shadow-lg scale-105'
                            : 'bg-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. CLARITY PURITY SIMULATION */}
              {active4C === 'clarity' && (
                <div className="flex flex-col items-center justify-center animate-fade-in space-y-4">
                  <div className="relative w-36 h-36 rounded-full border-2 border-dashed border-gold-400/50 flex items-center justify-center bg-black shadow-inner">
                    <div className="w-24 h-24 flex items-center justify-center">
                      <DiamondShapeSvg shape="Round" className="w-full h-full text-white stroke-[1.2]" />
                    </div>
                    {educationClarity === 'SI1' && (
                      <svg className="absolute inset-0 w-full h-full text-red-400 pointer-events-none" viewBox="0 0 100 100" fill="currentColor">
                        <circle cx="36" cy="42" r="2.5" />
                        <circle cx="62" cy="30" r="2" />
                        <circle cx="68" cy="65" r="2" />
                      </svg>
                    )}
                    {educationClarity === 'VS2' && (
                      <svg className="absolute inset-0 w-full h-full text-amber-300 pointer-events-none" viewBox="0 0 100 100" fill="currentColor">
                        <circle cx="38" cy="46" r="1.2" />
                      </svg>
                    )}
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {['FL', 'VVS1', 'VS1', 'VS2', 'SI1'].map(cla => (
                      <button
                        key={cla}
                        onClick={() => setEducationClarity(cla)}
                        className={`px-2.5 py-1.5 rounded-lg font-mono text-[10.5px] font-bold transition-all cursor-pointer ${
                          educationClarity === cla
                            ? 'bg-gold-500 text-black shadow-lg scale-105'
                            : 'bg-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {cla}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Stage Bottom Caption */}
            <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest z-10">
              RAY TRACED OPTICAL ACCURACY • 100% GIA CONFORMING
            </span>
          </div>

          {/* RIGHT: Master Jeweler Editorial Breakdown (col-span-6) */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6 text-left bg-white">
            
            <div className="space-y-4">
              
              {/* Category Tag */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-widest uppercase text-gold-600 font-bold bg-gold-50 border border-gold-300/60 px-2.5 py-1 rounded-full">
                  {active4C === 'carat' && 'PARAMETER 01 • DIAMOND MASS'}
                  {active4C === 'cut' && 'PARAMETER 02 • OPTICAL BRILLIANCE'}
                  {active4C === 'color' && 'PARAMETER 03 • COLORLESS SPECTRUM'}
                  {active4C === 'clarity' && 'PARAMETER 04 • PURITY SIGNATURE'}
                </span>
                <span className="text-[10px] font-mono text-neutral-400 uppercase">
                  WEIGHT: {educationCarat.toFixed(2)} CT
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl sm:text-3xl font-bold uppercase tracking-wide text-neutral-950">
                {active4C === 'carat' && 'Mastering Carat & Spread'}
                {active4C === 'cut' && 'Cut Proportions & Scintillation'}
                {active4C === 'color' && 'The Ice-Cold Color Spectrum'}
                {active4C === 'clarity' && 'Clarity Inclusions & Eye-Cleanliness'}
              </h3>

              {/* Educational Explanation */}
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                {active4C === 'carat' && 'Carat measures diamond weight (1.00 ct = 0.20 grams). However, a diamond’s millimeter diameter depends heavily on its cut depth. An Excellent Cut 1.50ct stone often has equal or larger visual spread than a deep, poorly-cut 1.70ct stone.'}
                {active4C === 'cut' && 'Cut is the single most critical factor for beauty. A Triple Excellent (Cut, Polish, Symmetry) diamond channels incident light through total internal reflection, projecting 99%+ brilliance and rainbow fire back to the viewer.'}
                {active4C === 'color' && 'Color grades range from D (completely icy colorless) to Z (warm tint). Because color differences are microscopic face-up, selecting G or H color yields a pristine white appearance while saving substantial budget.'}
                {active4C === 'clarity' && 'Clarity measures natural microscopic birthmarks under 10x magnification. VS1 and VS2 diamonds are 100% eye-clean — meaning no imperfections are visible to the naked human eye.'}
              </p>

              {/* Slider for Carat only */}
              {active4C === 'carat' && (
                <div className="space-y-2 pt-2 bg-[#fbf9f6] p-4 rounded-xl border border-gold-200/60">
                  <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-neutral-800 font-bold">
                    <span>ADJUST CARAT WEIGHT:</span>
                    <span className="text-gold-600 font-bold text-sm">{educationCarat.toFixed(2)} CT</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5.0"
                    step="0.05"
                    value={educationCarat}
                    onChange={(e) => setEducationCarat(parseFloat(e.target.value))}
                    className="w-full accent-gold-500 cursor-pointer h-2 bg-neutral-200 rounded-lg appearance-none"
                  />
                  <div className="flex justify-between text-[9px] text-neutral-400 font-mono">
                    <span>0.50 CT (5.2mm)</span>
                    <span>2.50 CT (8.8mm)</span>
                    <span>5.00 CT (11.0mm)</span>
                  </div>
                </div>
              )}

              {/* Master Jeweler Insider Recommendation */}
              <div className="p-4 bg-gold-50/70 border border-gold-300/70 rounded-xl space-y-1.5">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-gold-800 font-bold">
                  <span>💎</span>
                  <span>COMPRAR MÁS VALUE SWEET-SPOT</span>
                </div>
                <p className="text-[11.5px] text-neutral-800 font-normal leading-relaxed">
                  {active4C === 'carat' && 'Choose "Magic Weights" just under round numbers (e.g. 1.45ct or 1.90ct) for the same optical diameter at up to 20% lower price.'}
                  {active4C === 'cut' && 'Never compromise on Cut. Even a D Flawless diamond will look dull and lifeless if the cut symmetry is subpar.'}
                  {active4C === 'color' && 'Setting in 18k Yellow or Rose Gold? G, H, or I grades appear ultra-white against warm metal alloys.'}
                  {active4C === 'clarity' && 'Choose VS2 clarity. It gives you 100% eye-clean perfection without paying the massive premium for invisible microscopic grades.'}
                </p>
              </div>

            </div>

            {/* Direct Vault Action */}
            <div className="pt-2 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <Link
                href="/diamonds"
                className="w-full sm:w-auto px-6 py-3.5 bg-neutral-950 hover:bg-neutral-800 text-white font-sans text-xs uppercase font-bold tracking-widest transition-all shadow-md text-center flex items-center justify-center gap-2"
              >
                <span>SEARCH GIA VAULT</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
              </Link>
              <span className="text-[10px] font-mono text-neutral-400">
                10,000+ CERTIFIED STONES IN STOCK
              </span>
            </div>

          </div>

        </div>
      </section>



      {/* ========================================== */}
      {/* 6. SHOP BY CATEGORY GRID                   */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8 reveal-on-scroll">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <DiamondShapeSvg shape="Round" className="w-5 h-5 text-neutral-800 mx-auto mb-1 opacity-80" />
          <h2 className="font-serif text-2xl sm:text-3xl tracking-[0.25em] uppercase text-neutral-900 font-light">
            SHOP BY CATEGORY
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-8 pt-2">
          {[
            {
              name: 'NECKLACES',
              path: '/products?category=necklaces',
              image: '/assets/images/hero_necklaces.png'
            },
            {
              name: 'ENGAGEMENT RINGS',
              path: '/engagement-rings',
              image: '/assets/images/category_pear_ring.png'
            },
            {
              name: 'EARRINGS',
              path: '/products?category=earrings',
              image: '/assets/images/hero_earrings.png'
            },
            {
              name: 'BRACELETS',
              path: '/products?category=bracelets',
              image: '/assets/images/hero_bracelets.png'
            },
            {
              name: 'WEDDING RINGS',
              path: '/products?category=wedding bands',
              image: '/assets/images/hero_wedding_bands.png'
            },
            {
              name: 'BESPOKE & FINE JEWELLERY',
              path: '/configurator',
              image: '/assets/images/hero_fine_jewellery.png'
            }
          ].map((cat, idx) => (
            <Link
              key={idx}
              href={cat.path}
              className="group flex flex-col items-center cursor-pointer text-center"
            >
              <div className="w-full aspect-[3/4] overflow-hidden relative shadow-sm border border-neutral-200/60 bg-[#f7f5f0]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <span className="font-serif text-xs sm:text-base tracking-[0.15em] sm:tracking-[0.2em] font-medium text-neutral-900 uppercase pt-3 sm:pt-4 pb-1 group-hover:text-gold-600 transition-colors leading-snug">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ========================================== */}
      {/* ========================================== */}
      {/* 7. HERITAGE TIMELINE                       */}
      {/* ========================================== */}
      <section className="bg-[#0b0b0d] py-24 border-y border-gold-500/20 relative overflow-hidden reveal-on-scroll text-left">
        {/* Ambient gold glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold-500/10 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-14 relative z-10">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[11px] tracking-[0.35em] text-gold-400 font-bold uppercase block">OUR JOURNEY</span>
            <h2 className="font-serif text-3xl sm:text-4xl tracking-[0.15em] uppercase text-white font-light">Mayfair Heritage</h2>
            <p className="text-neutral-300 font-sans text-xs sm:text-sm tracking-wider leading-relaxed font-light">
              Decades of bench dedication, craftsmanship development, and design innovation in Mayfair, London.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { 
                year: '1998', 
                title: 'Atelier Foundation', 
                desc: 'Opened our first bespoke casting bench workshop in Mayfair, London, servicing exclusive local commission requests.',
                tag: 'MILESTONE 01'
              },
              { 
                year: '2008', 
                title: 'GIA Vault Integration', 
                desc: 'Pioneered direct access routing to international diamond indexes, bringing transparent dealer pricing to retail clients.',
                tag: 'MILESTONE 02'
              },
              { 
                year: '2018', 
                title: 'Ethical Alloys Covenant', 
                desc: 'Shifted 100% of setting casting lines to use recycled luxury metals and verified carbon-neutral lab diamond grow centers.',
                tag: 'MILESTONE 03'
              },
              { 
                year: '2026', 
                title: 'Bespoke Configurator', 
                desc: 'Introduced our live high-fidelity virtual ring assembly system, allowing customers to design and preview pieces instantly.',
                tag: 'MILESTONE 04'
              }
            ].map((ms, idx) => (
              <div 
                key={idx} 
                className="bg-[#141417] border border-gold-500/25 rounded-2xl p-7 flex flex-col justify-between space-y-6 group hover:border-gold-400/60 hover:-translate-y-1.5 transition-all duration-500 shadow-2xl hover:shadow-gold/10 relative overflow-hidden cursor-pointer"
              >
                {/* Gold foil sheen animation on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest font-bold text-gold-400 uppercase bg-neutral-900 border border-gold-500/30 px-3 py-1 rounded-full">
                      {ms.tag}
                    </span>
                    <span className="font-serif text-3xl font-extrabold text-gold-400/30 group-hover:text-gold-400 transition-colors duration-500">
                      {ms.year}
                    </span>
                  </div>

                  <h4 className="font-serif text-lg text-white font-bold uppercase tracking-wider group-hover:text-gold-300 transition-colors">
                    {ms.title}
                  </h4>

                  <p className="text-xs text-neutral-300 leading-relaxed font-light font-sans">
                    {ms.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-800 text-[10px] font-mono font-bold text-gold-400 uppercase tracking-widest flex items-center justify-between">
                  <span>Mayfair Bench</span>
                  <span className="text-neutral-500 font-normal">{ms.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>





      {/* ========================================== */}
      {/* 10. LUXURY SHOWROOM INVITE                 */}
      {/* ========================================== */}
      <section className="relative h-[65vh] min-h-[420px] flex items-center justify-center text-white overflow-hidden border-y border-gold-400/20 reveal-on-scroll">
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img 
            src="/assets/images/homepage_showroom.png" 
            alt="London Showroom Private Salon" 
            className="w-full h-full object-cover"
          />
          {/* Deep dark luxury overlay */}
          <div className="absolute inset-0 bg-[#07090e]/85 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-transparent to-[#07090e]/80" />
        </div>

        {/* Textured gold frame around the consultation text */}
        <div className="relative max-w-3xl mx-auto px-10 py-12 text-center space-y-6 z-10 border border-gold-300/20 bg-black/35 backdrop-blur-md rounded-sm m-4">
          <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-gold-400/45"></div>
          <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-gold-400/45"></div>
          <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-gold-400/45"></div>
          <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-gold-400/45"></div>

          <span className="text-[9px] tracking-[0.3em] text-gold-400 font-bold uppercase block">
            VIP Atelier Appointment
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-widest uppercase text-white leading-tight font-light">
            Comprar Más Private Concierge
          </h2>
          <p className="text-xs sm:text-sm font-sans tracking-wider leading-relaxed max-w-xl mx-auto text-neutral-300 font-light">
            Schedule a private one-on-one session to design custom commissions, get exact grillz dental molds fitted, inspect loose GIA diamonds under microscope loupes, or coordinate luxury jewelry & apparel styling.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <button
              onClick={handleBookAppointment}
              className="px-8 py-3.5 text-xs font-sans tracking-widest uppercase font-bold bg-white text-neutral-900 hover:bg-neutral-100 shadow-md hover:shadow-gold transition-all duration-300 rounded-sm cursor-pointer"
            >
              Book Private Consultation
            </button>
            <a
              href="https://www.instagram.com/comprarmas_official/?hl=en#"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3.5 text-xs font-sans tracking-widest uppercase font-bold bg-neutral-900 border border-gold-400 text-gold-300 hover:bg-neutral-800 transition-all duration-300 rounded-sm"
            >
              DM @comprarmas_official
            </a>
          </div>
        </div>
      </section>



      {/* ========================================== */}
      {/* 11. TRUST BADGES                           */}
      {/* ========================================== */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left reveal-on-scroll">
        <div className="border border-neutral-200/80 p-8 flex flex-col items-start space-y-4 bg-white rounded-sm shadow-xs hover-luxury-lift">
          <div className="p-3 bg-gold-50 border border-gold-200/50 rounded-sm">
            <ShieldCheck className="h-6 w-6 text-gold-600 stroke-[1.2]" />
          </div>
          <h4 className="font-serif text-sm uppercase tracking-wider text-neutral-900 font-bold">100% Insured Transit</h4>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
            Every shipment is registered with premium courier services, fully insured in transit, and requires direct adult signature verification.
          </p>
        </div>
        <div className="border border-neutral-200/80 p-8 flex flex-col items-start space-y-4 bg-white rounded-sm shadow-xs hover-luxury-lift">
          <div className="p-3 bg-gold-50 border border-gold-200/50 rounded-sm">
            <Truck className="h-6 w-6 text-gold-600 stroke-[1.2]" />
          </div>
          <h4 className="font-serif text-sm uppercase tracking-wider text-neutral-900 font-bold">Overnight FedEx Delivery</h4>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
            Complimentary shipping is automatically upgraded to overnight express once bench inspection is signed off.
          </p>
        </div>
        <div className="border border-neutral-200/80 p-8 flex flex-col items-start space-y-4 bg-white rounded-sm shadow-xs hover-luxury-lift">
          <div className="p-3 bg-gold-50 border border-gold-200/50 rounded-sm">
            <Award className="h-6 w-6 text-gold-600 stroke-[1.2]" />
          </div>
          <h4 className="font-serif text-sm uppercase tracking-wider text-neutral-900 font-bold">Lifetime Bench Warranty</h4>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
            Our warranty covers loose stone tightening, cleaning, and structural checks forever to preserve family heirlooms.
          </p>
        </div>
      </section>

    </div>
  );
}
