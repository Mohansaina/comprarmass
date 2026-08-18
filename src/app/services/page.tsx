'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Gem,
  Award,
  Layers,
  Sparkles
} from 'lucide-react';
import { useToast } from '@/context/ToastContext';

type ServiceTab = 'commissions' | 'repairs' | 'stone-replacement' | 'resale' | 'collabs';

export default function ServicesPage() {
  const { success, warning } = useToast();
  const [activeTab, setActiveTab] = useState<ServiceTab>('commissions');
  const [isMounted, setIsMounted] = useState(false);

  // Form states
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [serviceDetails, setServiceDetails] = useState('');
  const [budgetTier, setBudgetTier] = useState('£2,500 - £5,000');
  const [submitted, setSubmitted] = useState(false);

  // Tab metadata for dynamic photographic banners
  const tabData = {
    commissions: {
      tag: 'MAYFAIR ATELIER • BESPOKE FINE JEWELLERY',
      title: 'Bespoke Commissions',
      desc: 'Photorealistic 3D CAD modeling, custom wax casting, and hand-set solid gold & VVS diamonds.',
      image: '/assets/images/495796722_17855245344426391_1865744983267983749_n.jpg',
    },
    repairs: {
      tag: 'PRECISION MICROSCOPE & LASER BENCH',
      title: 'Jewelry Repairs & Restoration',
      desc: 'Seamless laser welding, invisible ring sizing, and full ultrasonic rhodium restoration.',
      image: '/assets/images/banner_laser_repairs.jpg',
    },
    'stone-replacement': {
      tag: 'GIA & IGI CERTIFIED DIAMOND SETTING',
      title: 'Stone Replacement & Setting',
      desc: 'Exact color, clarity, and millimeter matching with microscope-guided claw retipping.',
      image: '/assets/images/banner_stone_setting.jpg',
    },
    resale: {
      tag: 'DIRECT MAYFAIR ATELIER VALUATIONS',
      title: 'Resale, Buyback & Trade-In',
      desc: 'Top daily market payouts for scrap gold, loose certified diamonds, and luxury timepieces.',
      image: '/assets/images/banner_gold_resale.jpg',
    },
    collabs: {
      tag: 'VIP CONCIERGE & TALENT STYLING',
      title: 'Sponsorships & Collaborations',
      desc: 'Bespoke fine jewelry and luxury streetwear curation for recording artists and editorial productions.',
      image: '/assets/images/475824088_18090637357557056_6045718502855486264_n.jpg',
    }
  };

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.replace('#', '') as ServiceTab;
      if (['commissions', 'repairs', 'stone-replacement', 'resale', 'collabs'].includes(hash)) {
        setActiveTab(hash);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !serviceDetails) {
      warning('Please provide your name, email, and request details.');
      return;
    }
    setSubmitted(true);
    success('Your concierge inquiry has been sent! Our master atelier will respond within 24 hours.');
  };

  if (!isMounted) return null;

  const currentTab = tabData[activeTab];

  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 font-sans pb-24">
      
      {/* High-Impact Photographic Header Banner (Compact & Balanced Height) */}
      <section className="relative min-h-[220px] sm:min-h-[260px] flex items-center justify-center text-white px-6 sm:px-12 border-b border-gold-500/20 overflow-hidden py-8 sm:py-10">
        
        {/* Full Image Canvas with Subtle Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            key={activeTab}
            src={currentTab.image}
            alt={currentTab.title}
            className="w-full h-full object-cover animate-fade-in transition-all duration-700 ease-out"
          />
          {/* Balanced Luxury Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#090b10]/90 via-[#090b10]/60 to-[#090b10]/40" />
        </div>

        {/* Minimalist, Compact Luxury Typography */}
        <div className="max-w-3xl mx-auto text-center relative z-10 space-y-2">
          
          <span className="text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-[0.35em] text-gold-300 font-medium block drop-shadow-sm">
            {currentTab.tag}
          </span>

          <h1 className="font-serif text-2xl sm:text-4xl tracking-wide uppercase font-light text-white drop-shadow-md">
            {currentTab.title}
          </h1>

          <p className="text-xs sm:text-[13px] text-neutral-200 max-w-lg mx-auto leading-relaxed font-light drop-shadow-sm line-clamp-2">
            {currentTab.desc}
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 pt-1.5">
            <a 
              href="https://www.instagram.com/comprarmas_official/?hl=en#" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-white/95 hover:bg-white text-neutral-950 font-bold text-[11px] uppercase tracking-widest px-5 py-2 rounded-full transition-all shadow-md cursor-pointer"
            >
              <span>DM @comprarmas_official</span>
              <ArrowRight className="w-3 h-3" />
            </a>
            <Link
              href="/grillz"
              className="inline-flex items-center gap-1.5 bg-black/50 backdrop-blur-xs border border-white/30 text-white font-medium text-[11px] uppercase tracking-widest px-5 py-2 rounded-full hover:bg-white/10 transition-all shadow-sm"
            >
              <span>Grillz Studio</span>
            </Link>
          </div>

        </div>
      </section>

      {/* Services Nav Tabs Bar (Clean, Zero Emojis) */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-gold-300/30 py-3 px-4 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-start sm:justify-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar">
          {[
            { id: 'commissions' as ServiceTab, label: 'Commissions', sub: 'Custom 3D CAD' },
            { id: 'repairs' as ServiceTab, label: 'Repairs', sub: 'Laser Bench' },
            { id: 'stone-replacement' as ServiceTab, label: 'Stone Replacement', sub: 'Micro-Pave' },
            { id: 'resale' as ServiceTab, label: 'Resale & Buyback', sub: 'Valuations' },
            { id: 'collabs' as ServiceTab, label: 'Sponsorships', sub: 'VIP Talent' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSubmitted(false);
                if (typeof window !== 'undefined') {
                  window.history.replaceState(null, '', `#${tab.id}`);
                }
              }}
              className={`px-4 sm:px-5 py-2 rounded-lg text-xs tracking-wider transition-all flex flex-col items-center flex-shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-neutral-950 text-gold-300 shadow-md font-bold'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 font-medium'
              }`}
            >
              <span className="uppercase">{tab.label}</span>
              <span className={`text-[9px] font-mono mt-0.5 ${activeTab === tab.id ? 'text-gold-400/80' : 'text-neutral-400'}`}>
                {tab.sub}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        
        {/* TAB 1: BESPOKE COMMISSIONS */}
        {activeTab === 'commissions' && (
          <div className="space-y-12 animate-fade-in text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-7 space-y-6">
                <span className="text-[10px] font-mono tracking-[0.25em] text-gold-600 font-bold uppercase block">
                  I. ATELIER COMMISSIONS
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl text-neutral-900 tracking-tight font-light">
                  Solid Gold Casting & VVS Diamond Setting
                </h2>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  From diamond-encrusted custom skull medallions, iced-out Cuban links, and bespoke initial medallions to royal crown motifs. Comprar Más handles every stage in-house with photorealistic 3D CAD modeling and microscope-aligned stone setting.
                </p>

                {/* 3 Step Process */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-xs space-y-1">
                    <span className="font-mono text-xs text-gold-600 font-bold block">STEP 01</span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Concept & Sketch</h3>
                    <p className="text-[11px] text-neutral-500 leading-relaxed">Send us rough drawings, logos, or photo references.</p>
                  </div>
                  <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-xs space-y-1">
                    <span className="font-mono text-xs text-gold-600 font-bold block">STEP 02</span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900">3D CAD Rendering</h3>
                    <p className="text-[11px] text-neutral-500 leading-relaxed">Review 360° digital models with exact carat and weight metrics.</p>
                  </div>
                  <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-xs space-y-1">
                    <span className="font-mono text-xs text-gold-600 font-bold block">STEP 03</span>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Casting & Setting</h3>
                    <p className="text-[11px] text-neutral-500 leading-relaxed">Solid gold casting, microscope pavé setting, and hallmarking.</p>
                  </div>
                </div>

                {/* Photographic Showcase Strip */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="h-44 rounded-xl overflow-hidden border border-neutral-200 relative group shadow-sm">
                    <img 
                      src="/assets/images/495796722_17855245344426391_1865744983267983749_n.jpg" 
                      alt="Custom Skull Pendant" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3">
                      <span className="text-[10px] font-mono text-white font-bold uppercase tracking-wider">
                        VVS Custom Skull Medallion
                      </span>
                    </div>
                  </div>
                  <div className="h-44 rounded-xl overflow-hidden border border-neutral-200 relative group shadow-sm">
                    <img 
                      src="/assets/images/524474771_17865858354426391_3150509920068753389_n.jpg" 
                      alt="Custom 3D Baguette Mount" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3">
                      <span className="text-[10px] font-mono text-white font-bold uppercase tracking-wider">
                        3D Baguette & Micro-Pave Bench
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Commission Form */}
              <div className="lg:col-span-5">
                <div className="bg-neutral-950 text-white p-6 sm:p-8 rounded-2xl border border-neutral-800 shadow-xl space-y-6 text-left">
                  
                  <div>
                    <h3 className="font-serif text-xl tracking-wide uppercase font-light text-white">
                      Commission Consultation
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">Direct link to our master bench jeweller</p>
                  </div>

                  {submitted ? (
                    <div className="text-center py-8 space-y-3">
                      <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                      <h4 className="font-serif text-lg text-white uppercase font-bold">Inquiry Received</h4>
                      <p className="text-xs text-neutral-300">
                        Thank you, {clientName}. Our master CAD designer will reach out via WhatsApp / Email with preliminary concepts.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                      <div>
                        <label className="block uppercase tracking-wider text-[10px] text-neutral-400 font-bold mb-1">Your Full Name</label>
                        <input 
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Marcus Sterling"
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block uppercase tracking-wider text-[10px] text-neutral-400 font-bold mb-1">Email Address</label>
                          <input 
                            type="email"
                            required
                            value={clientEmail}
                            onChange={(e) => setClientEmail(e.target.value)}
                            placeholder="marcus@example.com"
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold-500"
                          />
                        </div>
                        <div>
                          <label className="block uppercase tracking-wider text-[10px] text-neutral-400 font-bold mb-1">Instagram (@handle)</label>
                          <input 
                            type="text"
                            value={instagramHandle}
                            onChange={(e) => setInstagramHandle(e.target.value)}
                            placeholder="@username"
                            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block uppercase tracking-wider text-[10px] text-neutral-400 font-bold mb-1">Estimated Budget Tier</label>
                        <select 
                          value={budgetTier}
                          onChange={(e) => setBudgetTier(e.target.value)}
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold-500"
                        >
                          <option value="£1,000 - £2,500">£1,000 - £2,500 (Silver / 10k Gold)</option>
                          <option value="£2,500 - £5,000">£2,500 - £5,000 (14k / 18k Solid Gold)</option>
                          <option value="£5,000 - £15,000">£5,000 - £15,000 (Full VVS Iced Custom)</option>
                          <option value="£15,000+">£15,000+ (Masterpiece Bespoke)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block uppercase tracking-wider text-[10px] text-neutral-400 font-bold mb-1">Project Concept / Description</label>
                        <textarea 
                          rows={3}
                          required
                          value={serviceDetails}
                          onChange={(e) => setServiceDetails(e.target.value)}
                          placeholder="Describe the piece you want made (dimensions, motif, metal purity, diamond clarity)..."
                          className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-2.5 text-white focus:outline-none focus:border-gold-500"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 bg-white text-neutral-950 font-bold uppercase tracking-widest rounded-lg hover:bg-neutral-200 transition-all cursor-pointer shadow-md mt-2"
                      >
                        Submit Commission Request
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: JEWELRY REPAIRS */}
        {activeTab === 'repairs' && (
          <div className="space-y-10 animate-fade-in text-left">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-[10px] font-mono tracking-[0.25em] text-gold-600 font-bold uppercase block">
                II. LASER RESTORATION
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-light">
                Precision Jewelry Repair Services
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Trust your most valuable pieces with certified bench jewellers. We handle seamless ring sizing, laser welding, clasp reconstruction, and rhodium dipping.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Laser Welding & Sizing',
                  desc: 'Seamless up/down ring resizing in solid gold, platinum, and silver without leaving solder marks.',
                  price: 'From £45'
                },
                {
                  title: 'Chain & Clasp Repair',
                  desc: 'Cuban link soldering, spring-ring replacement, and heavy custom diamond box lock rebuilding.',
                  price: 'From £35'
                },
                {
                  title: 'Prong Retipping',
                  desc: 'Rebuilding worn or bent claws under microscope to prevent loose diamond and gem loss.',
                  price: 'From £30 / prong'
                },
                {
                  title: 'Full Polish & Dip',
                  desc: 'Ultrasonic deep clean, mirror polishing, and high-lustre white rhodium electroplating.',
                  price: 'From £40'
                }
              ].map((service, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-gold-600 uppercase tracking-wider font-mono">{service.price}</span>
                    <h3 className="font-serif text-base text-neutral-900 font-bold">{service.title}</h3>
                    <p className="text-xs text-neutral-500 leading-relaxed">{service.desc}</p>
                  </div>
                  <button 
                    onClick={() => {
                      setServiceDetails(`Repair Service: ${service.title}`);
                      setActiveTab('commissions');
                    }}
                    className="text-xs uppercase font-bold text-neutral-900 hover:text-gold-600 transition-colors flex items-center gap-1 cursor-pointer pt-2"
                  >
                    <span>Request Repair Quote</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: STONE REPLACEMENT */}
        {activeTab === 'stone-replacement' && (
          <div className="space-y-10 animate-fade-in text-left">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-[10px] font-mono tracking-[0.25em] text-gold-600 font-bold uppercase block">
                III. GIA STONE SETTING
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-light">
                Micro-Pave Resetting & Gemstone Sourcing
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Lost a stone in your engagement ring, tennis bracelet, or custom pendant? We source exact optical and color-matched GIA diamonds, lab gems, and precious colored stones to restore perfection.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-sm space-y-3">
                <Gem className="w-6 h-6 text-gold-600" />
                <h3 className="font-serif text-base font-bold text-neutral-900">Exact Diamond Matching</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  We measure millimeter dimensions, table depth, clarity (FL-SI2), and color grade (D-H) to ensure replacement stones seamlessly match your existing setting.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-sm space-y-3">
                <Layers className="w-6 h-6 text-gold-600" />
                <h3 className="font-serif text-base font-bold text-neutral-900">Micro-Pave Rebuilding</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Damaged micro-beads and honeycomb seats are laser-rebuilt by hand before inserting fresh brilliant-cut melee diamonds.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-sm space-y-3">
                <Sparkles className="w-6 h-6 text-gold-600" />
                <h3 className="font-serif text-base font-bold text-neutral-900">Center Stone Upgrades</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Upgrade your ring or pendant to a larger carat GIA certified natural or lab-grown diamond while preserving your sentimental heirloom mount.
                </p>
              </div>
            </div>

            <div className="bg-neutral-950 text-white p-8 rounded-2xl border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-light text-white">Need a Stone Replaced Immediately?</h4>
                <p className="text-xs text-neutral-400">Send us a photo of the piece with the missing stone for an instant quotation.</p>
              </div>
              <a 
                href="https://www.instagram.com/comprarmas_official/?hl=en#" 
                target="_blank" 
                rel="noreferrer"
                className="bg-white text-neutral-950 px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-all flex items-center gap-2 shadow-md"
              >
                <span>Send Photo to @comprarmas_official</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* TAB 4: RESALE & BUYBACK */}
        {activeTab === 'resale' && (
          <div className="space-y-10 animate-fade-in text-left">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-[10px] font-mono tracking-[0.25em] text-gold-600 font-bold uppercase block">
                IV. MARKET APPRAISAL
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-light">
                Sell or Trade In Your Gold & Diamonds
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                We offer competitive market payouts and maximum trade-in value toward new custom commissions, iced chains, and luxury apparel drops.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-sm space-y-2 text-center">
                <span className="font-mono text-sm text-gold-600 font-bold block">01</span>
                <h3 className="font-serif text-base font-bold text-neutral-900">Scrap & Solid Gold</h3>
                <p className="text-xs text-neutral-500">Instant testing for 9k, 10k, 14k, 18k, 22k, and 24k gold based on daily market spot rates.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-sm space-y-2 text-center">
                <span className="font-mono text-sm text-gold-600 font-bold block">02</span>
                <h3 className="font-serif text-base font-bold text-neutral-900">Loose Diamonds</h3>
                <p className="text-xs text-neutral-500">GIA, IGI, and uncertified diamond evaluations with instant cash or store credit buyout.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-sm space-y-2 text-center">
                <span className="font-mono text-sm text-gold-600 font-bold block">03</span>
                <h3 className="font-serif text-base font-bold text-neutral-900">Luxury Watches</h3>
                <p className="text-xs text-neutral-500">Rolex, Audemars Piguet, Cartier, and custom iced-out timepieces trade-in concierge.</p>
              </div>
            </div>

            <div className="bg-neutral-950 text-white p-6 rounded-2xl border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
              <div>
                <h4 className="font-serif text-base font-bold text-white">Get an Appraisal in 30 Minutes</h4>
                <p className="text-xs text-neutral-400 mt-0.5">DM photos, weight, and certificates directly to our appraisal team.</p>
              </div>
              <a 
                href="https://www.instagram.com/comprarmas_official/?hl=en#" 
                target="_blank" 
                rel="noreferrer"
                className="bg-white text-neutral-950 px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-neutral-200 transition-all flex-shrink-0"
              >
                Appraise via Instagram DM
              </a>
            </div>
          </div>
        )}

        {/* TAB 5: SPONSORSHIPS & COLLABS */}
        {activeTab === 'collabs' && (
          <div className="space-y-10 animate-fade-in text-left">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-[10px] font-mono tracking-[0.25em] text-gold-600 font-bold uppercase block">
                V. VIP TALENT DESK
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-light">
                Partner with Comprar Más Jewellers & Apparel
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                We work closely with recording artists, athletes, creative directors, stylists, and digital creators for music video styling, red carpet appearances, and limited edition jewelry drops.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-neutral-200/80 shadow-md max-w-3xl mx-auto space-y-6">
              <div className="border-b border-neutral-200 pb-4">
                <h3 className="font-serif text-xl font-bold text-neutral-900">Talent & Partnership Request</h3>
                <p className="text-xs text-neutral-500 mt-1">Please provide verified social links and project shoot dates.</p>
              </div>

              {submitted ? (
                <div className="text-center py-6 space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                  <p className="text-sm font-bold text-neutral-800">Collaboration Request Submitted</p>
                  <p className="text-xs text-neutral-500">Our VIP talent coordinator will review your proposal and respond shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block uppercase tracking-wider text-[10px] text-neutral-500 font-bold mb-1">Talent / Brand Name</label>
                      <input 
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Artist / Agency Name"
                        className="w-full bg-[#faf9f6] border border-neutral-200 rounded-lg p-2.5 text-neutral-900 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="block uppercase tracking-wider text-[10px] text-neutral-500 font-bold mb-1">Official Instagram / Socials</label>
                      <input 
                        type="text"
                        required
                        value={instagramHandle}
                        onChange={(e) => setInstagramHandle(e.target.value)}
                        placeholder="@verified_handle"
                        className="w-full bg-[#faf9f6] border border-neutral-200 rounded-lg p-2.5 text-neutral-900 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[10px] text-neutral-500 font-bold mb-1">Management Contact Email</label>
                    <input 
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="mgmt@artistdomain.com"
                      className="w-full bg-[#faf9f6] border border-neutral-200 rounded-lg p-2.5 text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                  <div>
                    <label className="block uppercase tracking-wider text-[10px] text-neutral-500 font-bold mb-1">Project Details (Music Video / Editorial / Shoot Dates)</label>
                    <textarea 
                      rows={4}
                      required
                      value={serviceDetails}
                      onChange={(e) => setServiceDetails(e.target.value)}
                      placeholder="Describe the collaboration proposal, dates, and required jewelry styling pieces..."
                      className="w-full bg-[#faf9f6] border border-neutral-200 rounded-lg p-2.5 text-neutral-900 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-neutral-950 text-white font-bold uppercase tracking-widest rounded-lg hover:bg-neutral-800 transition-all cursor-pointer shadow-md"
                  >
                    Submit VIP Collaboration Proposal
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
