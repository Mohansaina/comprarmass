'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  Check, 
  ShoppingBag, 
  ArrowRight, 
  HelpCircle, 
  ShieldCheck, 
  Send, 
  Award,
  Clock,
  Truck
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

type ArchType = 'top' | 'bottom' | 'both';
type MetalPurity = '10k-yellow' | '10k-white' | '14k-yellow' | '14k-white' | '18k-yellow' | '18k-white' | '925-silver';
type GrillzStyle = 'mirror' | 'deep-cut' | 'diamond-dust' | 'vvs-pave' | 'open-face' | 'fangs';

export default function GrillzStudioPage() {
  const { addToCart } = useCart();
  const { success, warning } = useToast();

  const [arch, setArch] = useState<ArchType>('top');
  const [teethCount, setTeethCount] = useState<number>(6);
  const [metal, setMetal] = useState<MetalPurity>('14k-yellow');
  const [style, setStyle] = useState<GrillzStyle>('deep-cut');
  const [needImpressionKit, setNeedImpressionKit] = useState<boolean>(true);

  // Currency
  const [currency, setCurrency] = useState('EU / EUR');

  const formatPrice = (amount: number) => {
    const symbol = {
      'AE / AED': 'AED ',
      'GB / GBP': '£',
      'US / USD': '$',
      'EU / EUR': '€',
      'IN / INR': '₹',
    }[currency] || '£';

    const rate = {
      'AE / AED': 3.67,
      'GB / GBP': 1.0,
      'US / USD': 1.28,
      'EU / EUR': 1.18,
      'IN / INR': 105.0,
    }[currency] || 1.0;

    const converted = amount * rate;
    return `${symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  // Base price per tooth calculation
  const getToothRate = () => {
    let rate = 65; // Base 10k gold / silver
    if (metal === '925-silver') rate = 45;
    if (metal === '10k-yellow' || metal === '10k-white') rate = 65;
    if (metal === '14k-yellow' || metal === '14k-white') rate = 95;
    if (metal === '18k-yellow' || metal === '18k-white') rate = 145;

    // Style multipliers
    if (style === 'deep-cut') rate += 20;
    if (style === 'diamond-dust') rate += 35;
    if (style === 'open-face') rate += 25;
    if (style === 'fangs') rate += 30;
    if (style === 'vvs-pave') rate += 280; // hand-set VVS melee diamonds

    return rate;
  };

  const calculatedTotal = (getToothRate() * teethCount * (arch === 'both' ? 2 : 1)) + (needImpressionKit ? 25 : 0);

  const handleAddToCart = () => {
    const title = `${teethCount}-Piece ${arch === 'both' ? 'Top & Bottom' : arch === 'top' ? 'Top' : 'Bottom'} Custom Gold Grillz (${style.replace('-', ' ').toUpperCase()})`;
    addToCart({
      productId: `grillz-${Date.now()}`,
      productTitle: title,
      productImage: '/assets/images/503545241_17862149031426391_761653760876830438_n.jpg',
      price: calculatedTotal,
      customConfig: {
        category: 'grillz',
        shape: 'custom',
        setting: style,
        metal: metal,
        size: `${teethCount} teeth (${arch})${needImpressionKit ? ' + Mold Kit' : ''}`,
        price: calculatedTotal
      },
      quantity: 1
    });
    success('Custom Grillz order added to shopping bag!');
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-neutral-900 font-sans pb-24">
      {/* High-Impact Photographic Header Banner (Compact & Balanced Height) */}
      <section className="relative min-h-[220px] sm:min-h-[260px] flex items-center justify-center text-white px-6 sm:px-12 border-b border-gold-500/20 overflow-hidden py-8 sm:py-10">
        
        {/* Full Image Canvas with Minimalist Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/images/banner_custom_grillz.jpg"
            alt="Comprar Más Bespoke Gold & Diamond Grillz"
            className="w-full h-full object-cover animate-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090b10]/90 via-[#090b10]/60 to-[#090b10]/40" />
        </div>

        <div className="max-w-3xl mx-auto space-y-2 relative z-10 text-center">
          <span className="text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-[0.35em] text-gold-300 font-medium block drop-shadow-sm">
            PRECISION DENTAL ATELIER & IMPRESSION KITS
          </span>

          <h1 className="font-serif text-2xl sm:text-4xl uppercase font-light text-white drop-shadow-md">
            Custom Gold & Diamond Grillz
          </h1>

          <p className="text-xs sm:text-[13px] text-neutral-200 max-w-lg mx-auto leading-relaxed font-light drop-shadow-sm line-clamp-2">
            Solid 10k, 14k, 18k gold and VVS diamond-set custom dental caps, handcrafted with guaranteed precision fit.
          </p>

          <div className="pt-1.5 flex flex-wrap items-center justify-center gap-4 text-[9.5px] sm:text-[10.5px] font-mono text-neutral-300">
            <span>SOLID PRECIOUS METALS</span>
            <span>•</span>
            <span>HOME IMPRESSION KIT INCLUDED</span>
            <span>•</span>
            <span>LIFETIME ATELIER GUARANTEE</span>
          </div>
        </div>
      </section>

      {/* Interactive Builder */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Controls Column (col-span-7) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* 1. Arch Selection */}
            <div className="space-y-3 bg-white p-6 rounded-2xl border border-gold-200/60 shadow-xs">
              <label className="text-xs uppercase tracking-wider font-bold text-neutral-800 block">
                1. Select Arch Placement
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'top' as ArchType, label: 'Top Arch', sub: 'Upper Teeth' },
                  { id: 'bottom' as ArchType, label: 'Bottom Arch', sub: 'Lower Teeth' },
                  { id: 'both' as ArchType, label: 'Full Set (Top & Bottom)', sub: 'Complete Arch' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setArch(item.id)}
                    className={`p-3.5 rounded-xl border text-center transition-all cursor-pointer ${
                      arch === item.id 
                        ? 'border-gold-500 bg-gold-50/50 text-gold-800 font-bold shadow-xs'
                        : 'border-neutral-200 hover:border-neutral-300 text-neutral-700'
                    }`}
                  >
                    <span className="text-xs font-semibold block">{item.label}</span>
                    <span className="text-[10px] text-neutral-400 font-normal">{item.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Number of Teeth */}
            <div className="space-y-3 bg-white p-6 rounded-2xl border border-gold-200/60 shadow-xs">
              <div className="flex justify-between items-center">
                <label className="text-xs uppercase tracking-wider font-bold text-neutral-800">
                  2. Number of Teeth (Per Arch)
                </label>
                <span className="text-xs font-bold text-gold-600 font-mono">{teethCount} Teeth</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[1, 4, 6, 8, 10].map((num) => (
                  <button
                    key={num}
                    onClick={() => setTeethCount(num)}
                    className={`py-3 rounded-xl border text-center transition-all cursor-pointer ${
                      teethCount === num
                        ? 'border-gold-500 bg-gold-500 text-neutral-950 font-bold shadow-sm'
                        : 'border-neutral-200 hover:border-neutral-300 text-neutral-700'
                    }`}
                  >
                    <span className="text-xs font-bold">{num === 1 ? 'Single Cap' : `${num}pc`}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Metal & Purity */}
            <div className="space-y-3 bg-white p-6 rounded-2xl border border-gold-200/60 shadow-xs">
              <label className="text-xs uppercase tracking-wider font-bold text-neutral-800 block">
                3. Metal & Gold Karat Purity
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: '10k-yellow' as MetalPurity, label: '10K Yellow Gold', desc: 'Durable & Solid' },
                  { id: '10k-white' as MetalPurity, label: '10K White Gold', desc: 'Bright White' },
                  { id: '14k-yellow' as MetalPurity, label: '14K Yellow Gold', desc: 'Rich Gold Lustre' },
                  { id: '14k-white' as MetalPurity, label: '14K White Gold', desc: 'Luxury White' },
                  { id: '18k-yellow' as MetalPurity, label: '18K Yellow Gold', desc: 'Ultra Deep Rich Gold' },
                  { id: '925-silver' as MetalPurity, label: '.925 Sterling Silver', desc: 'High Mirror Polish' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMetal(m.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      metal === m.id
                        ? 'border-gold-500 bg-gold-50/50 text-gold-800 font-bold shadow-xs'
                        : 'border-neutral-200 hover:border-neutral-300 text-neutral-700'
                    }`}
                  >
                    <span className="text-xs font-semibold block">{m.label}</span>
                    <span className="text-[9.5px] text-neutral-400 font-normal">{m.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Finish & Diamond Setting Style */}
            <div className="space-y-3 bg-white p-6 rounded-2xl border border-gold-200/60 shadow-xs">
              <label className="text-xs uppercase tracking-wider font-bold text-neutral-800 block">
                4. Custom Style & Setting
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'mirror' as GrillzStyle, label: 'Plain High Polish', sub: 'Classic Mirror' },
                  { id: 'deep-cut' as GrillzStyle, label: 'Deep Permanent Cut', sub: 'Realistic Separation' },
                  { id: 'diamond-dust' as GrillzStyle, label: 'Diamond Dust Finish', sub: 'Sparkling Texture' },
                  { id: 'vvs-pave' as GrillzStyle, label: 'VVS Diamond Pave', sub: 'Full Iced Micro-Pave' },
                  { id: 'open-face' as GrillzStyle, label: 'Open Face Window', sub: 'Framed Outline' },
                  { id: 'fangs' as GrillzStyle, label: 'Extended Fangs', sub: 'Vampire / Sharp Cut' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      style === s.id
                        ? 'border-gold-500 bg-gold-50/50 text-gold-800 font-bold shadow-xs'
                        : 'border-neutral-200 hover:border-neutral-300 text-neutral-700'
                    }`}
                  >
                    <span className="text-xs font-semibold block">{s.label}</span>
                    <span className="text-[9.5px] text-neutral-400 font-normal">{s.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Impression Kit Toggle */}
            <div className="bg-gold-50/40 border border-gold-200 p-5 rounded-2xl flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-base">📦</span>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900">Include Dental Mold Impression Kit</h4>
                </div>
                <p className="text-[11px] text-neutral-500">Shipped with dental putty, dual trays, and prepaid return packaging.</p>
              </div>
              <input 
                type="checkbox"
                checked={needImpressionKit}
                onChange={(e) => setNeedImpressionKit(e.target.checked)}
                className="w-5 h-5 accent-gold-600 rounded cursor-pointer"
              />
            </div>
          </div>

          {/* Summary & Sticky Order Card (col-span-5) */}
          <div className="lg:col-span-5">
            <div className="bg-neutral-950 text-white p-8 rounded-2xl border border-gold-500/30 shadow-2xl space-y-6 sticky top-36">
              
              <div className="border-b border-neutral-800 pb-4 space-y-1">
                <span className="text-[10px] font-mono tracking-widest text-gold-400 uppercase font-bold">Estimated Order Summary</span>
                <h3 className="font-serif text-2xl uppercase text-white font-light">Custom Grillz Spec</h3>
              </div>

              <div className="space-y-3 text-xs font-sans">
                <div className="flex justify-between py-1 border-b border-neutral-850">
                  <span className="text-neutral-400">Arch Placement:</span>
                  <span className="font-bold uppercase text-white">{arch === 'both' ? 'Top & Bottom (Full)' : arch}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-850">
                  <span className="text-neutral-400">Teeth Count:</span>
                  <span className="font-bold text-white">{teethCount} Teeth {arch === 'both' ? 'x 2 Arches' : ''}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-850">
                  <span className="text-neutral-400">Precious Metal:</span>
                  <span className="font-bold uppercase text-gold-300">{metal.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-850">
                  <span className="text-neutral-400">Custom Style:</span>
                  <span className="font-bold uppercase text-white">{style.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-850">
                  <span className="text-neutral-400">Impression Mold Kit:</span>
                  <span className="font-bold text-white">{needImpressionKit ? 'Included (+£25)' : 'Self-Supplied Mold'}</span>
                </div>
              </div>

              <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 block">Total Quotation</span>
                <div className="font-serif text-3xl font-bold text-gold-400">
                  {formatPrice(calculatedTotal)}
                </div>
                <span className="text-[10px] text-neutral-400 font-light block">Includes mirror polishing, hallmark authentication & insured delivery.</span>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 text-neutral-950 font-bold uppercase tracking-widest rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Custom Grillz to Bag</span>
                </button>

                <a
                  href="https://www.instagram.com/comprarmas_official/?hl=en#"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 text-gold-300 border border-gold-500/30 font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
                >
                  <span>Inquire via DM @comprarmas_official</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[10px] text-neutral-400 pt-2 border-t border-neutral-850">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                  <span>Guaranteed Snug Fit</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                  <span>Free Return Mold Shipping</span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* How The Mold Process Works in 3 Steps */}
        <section className="mt-20 py-12 border-t border-gold-200/60">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-[10px] font-mono tracking-widest text-gold-600 uppercase font-bold">Impression Guide</span>
            <h2 className="font-serif text-2xl sm:text-3xl uppercase font-light text-neutral-900">How It Works in 3 Simple Steps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-6 rounded-2xl border border-gold-200/50 shadow-xs space-y-3">
              <span className="w-10 h-10 rounded-full bg-gold-500 text-neutral-950 font-bold flex items-center justify-center mx-auto text-sm">1</span>
              <h3 className="font-serif text-base font-bold text-neutral-900">Receive Impression Kit</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                We ship medical-grade dental putty and trays right to your door with a step-by-step video guide.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gold-200/50 shadow-xs space-y-3">
              <span className="w-10 h-10 rounded-full bg-gold-500 text-neutral-950 font-bold flex items-center justify-center mx-auto text-sm">2</span>
              <h3 className="font-serif text-base font-bold text-neutral-900">Send Back Your Mold</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Take your teeth impression in 3 minutes, pack it in the prepaid return envelope, and drop it in the mail.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gold-200/50 shadow-xs space-y-3">
              <span className="w-10 h-10 rounded-full bg-gold-500 text-neutral-950 font-bold flex items-center justify-center mx-auto text-sm">3</span>
              <h3 className="font-serif text-base font-bold text-neutral-900">Master Crafting & Delivery</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Our bench jewellers 3D scan your mold, cast your solid gold grillz, hand-set any diamonds, and ship with tracked insurance.
              </p>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
