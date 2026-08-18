'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, Clock, MapPin, ArrowRight, MessageCircle, ShieldCheck, Check, Sparkles, Gem, Award } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { success, error, warning } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        if (response.status === 200) {
          warning(data.message || 'You are already subscribed!');
        } else {
          setSubscribed(true);
          success(data.message || 'Successfully subscribed to VIP Vault List!');
          setEmail('');
          setTimeout(() => setSubscribed(false), 5000);
        }
      } else {
        error(data.error || 'Failed to subscribe. Please try again.');
      }
    } catch (err) {
      console.error('Newsletter subscribe error:', err);
      error('Failed to connect to the server.');
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#0e1017] via-[#090b10] to-[#040507] text-neutral-300 font-sans border-t border-gold-500/25 relative overflow-hidden">
      
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-gold-600/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Luxury Guarantee Strip */}
      <div className="bg-neutral-950/80 backdrop-blur-md py-3.5 px-4 text-center border-b border-gold-500/15 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[10.5px] font-mono tracking-widest uppercase text-neutral-300">
          <div className="flex items-center gap-2 text-gold-300 mx-auto sm:mx-0">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            <span className="font-bold">100% Insured Worldwide Transit</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-neutral-300">
            <Gem className="w-3.5 h-3.5 text-gold-400" />
            <span>GIA & IGI Certified Diamonds</span>
          </div>
          <div className="hidden lg:flex items-center gap-2 text-neutral-300">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>In-House 3D CAD & Dental Studio</span>
          </div>
          <div className="flex items-center gap-2 text-gold-300 mx-auto sm:mx-0">
            <Award className="w-4 h-4 text-gold-400" />
            <span className="font-bold">Lifetime Atelier Warranty</span>
          </div>
        </div>
      </div>

      {/* Main 5-Column Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 text-left relative z-10">
        
        {/* Column 1: Brand, Identity & Community (col-span-3) */}
        <div className="lg:col-span-3 space-y-6">
          <Link href="/" className="inline-flex items-center gap-3.5 group">
            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold-400/80 p-0.5 bg-black shadow-xl flex-shrink-0 group-hover:border-gold-300 group-hover:scale-105 transition-all duration-300">
              <img 
                src="/assets/images/comprarmas_logo.png" 
                alt="Comprar Más Official Emblem" 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <span className="font-serif text-lg tracking-[0.16em] uppercase text-white font-bold block leading-tight group-hover:text-gold-300 transition-colors">
                COMPRAR MÁS
              </span>
              <span className="text-[9.5px] tracking-[0.3em] text-gold-400 uppercase font-mono font-semibold block mt-0.5">
                JEWELLERS & APPAREL
              </span>
            </div>
          </Link>

          <p className="text-xs text-neutral-300 leading-relaxed font-light font-sans">
            Mayfair bespoke fine jewelry atelier & luxury streetwear. Renowned for custom iced commissions, precision dental grillz, laser bench repairs, and certified diamonds.
          </p>

          {/* Instagram Community Pill */}
          <div className="p-3 bg-neutral-900/90 border border-gold-500/25 rounded-xl space-y-1">
            <div className="flex items-center justify-between text-[10px] font-mono">
              <span className="text-gold-400 font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                @COMPRARMAS_OFFICIAL
              </span>
              <span className="text-neutral-400">1,870+ FOLLOWERS</span>
            </div>
            <p className="text-[10px] text-neutral-400 font-light">
              Daily atelier progress, custom CAD unboxings & VIP drops.
            </p>
          </div>

          {/* Social Icon Buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="https://www.instagram.com/comprarmas_official/?hl=en#"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-gold-400 hover:bg-gold-500/20 hover:scale-105 transition-all duration-300 shadow-md"
              title="Instagram @comprarmas_official"
            >
              <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="1.8" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-gold-400 hover:bg-gold-500/20 hover:scale-105 transition-all duration-300 shadow-md"
              title="Facebook"
            >
              <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.82 0-1.667.417-1.667 1.771v2.21h3.91l-.552 3.667h-3.358v7.98c-1.39.297-2.83.297-4.22 0z" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-gold-400 hover:bg-gold-500/20 hover:scale-105 transition-all duration-300 shadow-md"
              title="Twitter / X"
            >
              <svg className="w-3.5 h-3.5 fill-currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-white hover:border-gold-400 hover:bg-gold-500/20 hover:scale-105 transition-all duration-300 shadow-md"
              title="WhatsApp VIP Concierge"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: 8 Bespoke Services (col-span-2) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-serif text-sm uppercase tracking-[0.14em] text-white font-bold border-b border-gold-500/25 pb-2.5 flex items-center gap-1.5">
            <span className="text-gold-400">✦</span> Atelier Services
          </h4>
          <ul className="space-y-2.5 text-xs font-light text-neutral-300">
            <li>
              <Link href="/services#commissions" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">
                Bespoke Commissions
              </Link>
            </li>
            <li>
              <Link href="/configurator" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">
                Custom 3D Pieces
              </Link>
            </li>
            <li>
              <Link href="/grillz" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">
                Grillz Studio
              </Link>
            </li>
            <li>
              <Link href="/services#repairs" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">
                Repairs & Sizing
              </Link>
            </li>
            <li>
              <Link href="/services#stone-replacement" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">
                Stone Replacement
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">
                Retail Storefront
              </Link>
            </li>
            <li>
              <Link href="/services#resale" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">
                Resale & Trade-In
              </Link>
            </li>
            <li>
              <Link href="/services#collabs" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">
                Sponsorships & Collabs
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: My Account & Client Care (col-span-2) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-serif text-sm uppercase tracking-[0.14em] text-white font-bold border-b border-gold-500/25 pb-2.5 flex items-center gap-1.5">
            <span className="text-gold-400">✦</span> Client Care
          </h4>
          <ul className="space-y-2.5 text-xs font-light text-neutral-300">
            <li>
              <Link href="/auth/signin" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">VIP Client Portal</Link>
            </li>
            <li>
              <Link href="/orders" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">Track My Order</Link>
            </li>
            <li>
              <Link href="/services#commissions" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">3D CAD Job Status</Link>
            </li>
            <li>
              <Link href="/grillz" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">Dental Impression Kits</Link>
            </li>
            <li>
              <Link href="/diamonds" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">GIA Diamond Vault</Link>
            </li>
          </ul>

          <h5 className="font-serif text-xs uppercase tracking-wider text-neutral-200 font-bold pt-3 border-t border-neutral-800/80 pb-1">
            Atelier Support
          </h5>
          <ul className="space-y-2 text-xs font-light text-neutral-300">
            <li>
              <Link href="/services" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">Frequently Asked Questions</Link>
            </li>
            <li>
              <Link href="/services#repairs" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">Lifetime Bench Warranty</Link>
            </li>
            <li>
              <Link href="/services#resale" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">Gold Valuations & Returns</Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Company & Legal (col-span-2) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-serif text-sm uppercase tracking-[0.14em] text-white font-bold border-b border-gold-500/25 pb-2.5 flex items-center gap-1.5">
            <span className="text-gold-400">✦</span> Company
          </h4>
          <ul className="space-y-2.5 text-xs font-light text-neutral-300">
            <li>
              <Link href="/about" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">About Comprar Más</Link>
            </li>
            <li>
              <Link href="/about#story" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">Our Mayfair Heritage</Link>
            </li>
            <li>
              <Link href="/diamonds" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">GIA Diamond Standards</Link>
            </li>
            <li>
              <Link href="/services#collabs" className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block">VIP Stylists & Talent</Link>
            </li>
          </ul>

          <h5 className="font-serif text-xs uppercase tracking-wider text-neutral-200 font-bold pt-3 border-t border-neutral-800/80 pb-1">
            Trust & Legal
          </h5>
          <ul className="space-y-2 text-xs font-light text-neutral-300">
            <li>
              <span className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block cursor-pointer">Terms of Service</span>
            </li>
            <li>
              <span className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block cursor-pointer">Privacy & Data Policy</span>
            </li>
            <li>
              <span className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block cursor-pointer">Cookie Settings</span>
            </li>
            <li>
              <span className="hover:text-gold-300 hover:translate-x-1 transition-all inline-block cursor-pointer">Anti-Money Laundering</span>
            </li>
          </ul>
        </div>

        {/* Column 5: VIP Concierge & Contact (col-span-3) */}
        <div className="lg:col-span-3 space-y-5">
          <div className="bg-gradient-to-b from-neutral-900/90 to-neutral-950/90 border border-gold-500/30 p-5 rounded-2xl shadow-xl space-y-4 text-left relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold-400/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
              <h4 className="font-serif text-sm uppercase tracking-[0.14em] text-white font-bold">
                VIP Concierge
              </h4>
              <span className="text-[9px] font-mono text-gold-400 bg-gold-500/10 px-2 py-0.5 rounded-full font-bold">
                MAYFAIR, LONDON
              </span>
            </div>

            <div className="space-y-3 text-xs font-light">
              
              {/* Phone / WhatsApp */}
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-neutral-800 border border-neutral-700 text-gold-400 flex-shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[9.5px] font-mono uppercase tracking-widest text-neutral-400 block">
                    ATELIER LINE & WHATSAPP
                  </span>
                  <a href="tel:+442079460912" className="text-white hover:text-gold-300 font-bold transition-colors block text-[12px]">
                    +44 (0) 20 7946 0912
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-neutral-800 border border-neutral-700 text-gold-400 flex-shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[9.5px] font-mono uppercase tracking-widest text-neutral-400 block">
                    CONCIERGE HOURS
                  </span>
                  <p className="text-neutral-300 text-[11.5px]">
                    Mon – Sat: 9:00 AM – 7:00 PM GMT
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-neutral-800 border border-neutral-700 text-gold-400 flex-shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[9.5px] font-mono uppercase tracking-widest text-neutral-400 block">
                    EMAIL INQUIRIES
                  </span>
                  <a href="mailto:comprarmas.official@gmail.com" className="text-gold-300 hover:underline font-mono text-[11px] break-all">
                    comprarmas.official@gmail.com
                  </a>
                </div>
              </div>

            </div>

            {/* Quick Vault List Signup */}
            <div className="pt-2 border-t border-neutral-800">
              <span className="text-[9.5px] font-mono uppercase tracking-widest text-gold-400 font-bold block mb-1.5">
                JOIN THE VAULT LIST:
              </span>
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-[#10141d] border border-neutral-700 focus:border-gold-400 px-3 py-2 text-xs text-white placeholder-neutral-500 rounded-lg pr-18 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 px-3 py-1.2 text-[9px] uppercase font-bold tracking-wider bg-gold-500 hover:bg-gold-400 text-neutral-950 rounded-md transition-colors cursor-pointer"
                >
                  {subscribed ? <Check className="w-3 h-3" /> : 'JOIN'}
                </button>
              </form>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Bar: Country / Region + Copyright + Payment Badges */}
      <div className="bg-[#030406] border-t border-neutral-900 py-6 px-6 sm:px-8 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-neutral-400">
          
          {/* Region / Currency Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase text-neutral-500 font-semibold">VIEW AS:</span>
            <div className="inline-flex items-center gap-1.5 bg-neutral-900/90 border border-neutral-800 px-2.5 py-1 rounded-lg text-white font-mono text-[11px] shadow-sm">
              <span>🇬🇧</span>
              <span>United Kingdom (GBP £)</span>
            </div>
            <div className="inline-flex items-center gap-1.5 bg-neutral-900/90 border border-neutral-800 px-2.5 py-1 rounded-lg text-neutral-300 font-mono text-[11px] shadow-sm">
              <span>🌐</span>
              <span>English</span>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-center font-light">
            © 2026 <strong className="text-white font-semibold">Comprar Más Jewellers & Apparel</strong>. All rights reserved.
          </p>

          {/* Payment Icons */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-[9px] font-mono font-bold text-neutral-300">
            <span className="px-2 py-0.8 bg-neutral-900 border border-neutral-800 rounded">VISA</span>
            <span className="px-2 py-0.8 bg-neutral-900 border border-neutral-800 rounded">MASTERCARD</span>
            <span className="px-2 py-0.8 bg-neutral-900 border border-neutral-800 rounded">AMEX</span>
            <span className="px-2 py-0.8 bg-neutral-900 border border-neutral-800 rounded">APPLE PAY</span>
            <span className="px-2 py-0.8 bg-neutral-900 border border-neutral-800 rounded">G PAY</span>
            <span className="px-2 py-0.8 bg-neutral-900 border border-neutral-800 rounded">KLARNA</span>
          </div>

        </div>
      </div>

    </footer>
  );
}
