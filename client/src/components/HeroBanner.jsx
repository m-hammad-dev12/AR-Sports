import React from 'react';
import {
  Sparkles,
  Shirt,
  Shield,
  ArrowRight,
  MessageSquare,
  CheckCircle2,
  Award,
  Flame,
  Star
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';
import CustomerReviews from './CustomerReviews';

export default function HeroBanner({ setActivePage, setSelectedCategory, onSelectProduct }) {
  // Featured Products and Best Sellers come only from the flags in products.js.
  const featuredProducts = PRODUCTS.filter(p => p.isFeatured).slice(0, 8);
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);
  const showcaseBat = PRODUCTS.find(p => p.id === 'CRIC-BAT-PRO');
  const showcaseNet = PRODUCTS.find(p => p.id === 'NET-CRIC-CAGE');

  const goCatalog = (cat) => {
    setSelectedCategory(cat);
    setActivePage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-hidden transition-colors duration-200">

      {/* Dynamic Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-sports-accent/10 dark:bg-sports-accent/10 light:bg-sports-accent/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-red-600/10 dark:bg-red-600/10 light:bg-red-600/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* 1. HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sports-accent/15 border border-sports-accent/30 text-sports-accent text-xs sm:text-sm font-black tracking-wider uppercase">
              <Flame className="w-4 h-4 fill-sports-accent" />
              <span>RAWALPINDI & ISLAMABAD PREMIER SPORTS GEAR</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tight text-white dark:text-white light:text-slate-900 leading-[0.95]">
              ENGINEERED FOR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sports-accent via-red-500 to-red-400">
                CHAMPIONSHIP
              </span> PERFORMANCE
            </h1>

            <p className="text-base sm:text-lg text-gray-300 dark:text-gray-300 light:text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              {BUSINESS_CONFIG.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={() => goCatalog('all')}
                className="flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-sports-accent to-red-700 hover:from-sports-accentHover hover:to-red-800 text-white font-black text-sm tracking-wide shadow-xl shadow-red-700/30 transform hover:-translate-y-0.5 transition-all"
              >
                <span>Shop All Equipment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setActivePage('customizer');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-2 px-7 py-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-sm tracking-wide shadow-lg shadow-red-700/20 transform hover:-translate-y-0.5 transition-all"
              >
                <Shirt className="w-4 h-4" />
                <span>Custom Jersey Designer</span>
              </button>

              <a
                href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent("Salam AR Sports! I want to discuss a customized kit or equipment order.")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-4 rounded-xl border border-gray-800 dark:border-gray-800 light:border-slate-300 bg-gray-900/60 dark:bg-gray-900/60 light:bg-white text-gray-200 dark:text-gray-200 light:text-slate-800 hover:text-white font-bold text-xs transition-all"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Desk</span>
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-800 dark:border-gray-800 light:border-slate-200 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-heading font-black text-white dark:text-white light:text-slate-900">Since 2018</div>
                <div className="text-xs text-gray-400 dark:text-gray-400 light:text-slate-500 font-semibold">Serving Rawalpindi & Islamabad</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-heading font-black text-red-500">Grade 1</div>
                <div className="text-xs text-gray-400 dark:text-gray-400 light:text-slate-500 font-semibold">English Willow Bats</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-heading font-black text-sports-accent">COD</div>
                <div className="text-xs text-gray-400 dark:text-gray-400 light:text-slate-500 font-semibold">Nationwide Delivery</div>
              </div>
            </div>

          </div>

          {/* Right Visual Banner Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-gray-800 dark:border-gray-800 light:border-slate-200 bg-gradient-to-b from-[#1F1F1F] to-[#111111] dark:from-[#1F1F1F] dark:to-[#111111] light:from-slate-50 light:to-white p-3 shadow-2xl">

              {/* Client Official Showroom Banner */}
              <div className="relative rounded-2xl overflow-hidden group aspect-square sm:aspect-auto">
                <img
                  src={BUSINESS_CONFIG.banner}
                  alt="AR Sports Sublimations Hub Showroom"
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 text-red-500 text-xs font-black w-fit mb-1 border border-red-600/40">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>RAWALPINDI SHOWROOM</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-heading font-black text-white">
                    AR SPORTS ISLAMABAD
                  </h3>
                  <p className="text-xs text-gray-300">
                    Jmal Plaza, High Court Road, Near Car Chowk (Near Allied Bank)
                  </p>
                </div>
              </div>

              {/* Float Quality Badge */}
              <div className="absolute -bottom-3 -left-3 bg-[#1A1A1A] dark:bg-[#1A1A1A] light:bg-white border border-gray-700 dark:border-gray-700 light:border-slate-300 p-3.5 rounded-2xl shadow-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sports-accent/20 border border-sports-accent/40 flex items-center justify-center text-sports-accent">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-black text-white dark:text-white light:text-slate-900">Direct From Manufacturer</div>
                  <div className="text-[11px] text-gray-400 dark:text-gray-400 light:text-slate-500">Unmatched Quality & Prices</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. SPORTS CATEGORY CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-gray-800 dark:border-gray-800 light:border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-black uppercase text-red-500 tracking-wider">
              Browse by Discipline
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-white dark:text-white light:text-slate-900 mt-1">
              CHAMPIONSHIP SPORTS DISCIPLINES
            </h2>
          </div>
          <button
            onClick={() => goCatalog('all')}
            className="text-xs sm:text-sm font-bold text-sports-accent hover:text-red-500 inline-flex items-center gap-1.5"
          >
            <span>Explore Complete Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.filter(c => c.id !== 'all').map((cat) => (
            <div
              key={cat.id}
              onClick={() => goCatalog(cat.id)}
              className="group cursor-pointer rounded-2xl p-5 border border-gray-800 dark:border-gray-800 light:border-slate-200 bg-[#1A1A1A] dark:bg-[#1A1A1A] light:bg-white hover:border-sports-accent/70 transition-all duration-300 shadow-lg hover:shadow-red-700/10 flex flex-col items-center text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-sports-accent/10 dark:bg-sports-accent/10 light:bg-red-50 border border-sports-accent/30 text-sports-accent flex items-center justify-center group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600 transition-all">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white dark:text-white light:text-slate-900 group-hover:text-sports-accent transition-colors">
                  {cat.name}
                </h4>
                <span className="text-[11px] text-gray-400 dark:text-gray-400 light:text-slate-500 font-medium">
                  {cat.count} Items
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HARD-BALL CRICKET EQUIPMENT SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-r from-[#1F1F1F] via-[#171717] to-[#111111] dark:from-[#1F1F1F] dark:via-[#171717] dark:to-[#111111] light:from-slate-100 light:to-white rounded-3xl p-6 sm:p-10 border border-gray-800 dark:border-gray-800 light:border-slate-300 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sports-accent/20 text-sports-accent text-xs font-black">
                <Shield className="w-3.5 h-3.5" />
                <span>AUTHENTIC HARD-BALL SPECIALTY</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-heading font-black text-white dark:text-white light:text-slate-900 leading-tight">
                CRICKET BATS, PADS & PRACTICE NETS
              </h2>
              <p className="text-sm text-gray-300 dark:text-gray-300 light:text-slate-600 leading-relaxed">
                Hand-picked air-dried Grade 1 English Willow bats with massive 40mm power edges, 4-piece alum-tanned match leather balls, titanium helmets, and UV-resistant practice cages.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => goCatalog('cricket')}
                  className="px-5 py-3 rounded-xl bg-sports-accent hover:bg-sports-accentHover text-white font-black text-xs shadow-lg shadow-red-700/30"
                >
                  Shop Hard-Ball Gear &rarr;
                </button>
                <button
                  onClick={() => goCatalog('nets')}
                  className="px-5 py-3 rounded-xl bg-gray-800 dark:bg-gray-800 light:bg-slate-200 text-white dark:text-white light:text-slate-800 font-bold text-xs hover:bg-gray-700"
                >
                  View Cricket Practice Nets
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {showcaseBat && (
                <div
                  onClick={() => onSelectProduct(showcaseBat)}
                  className="cursor-pointer group rounded-2xl overflow-hidden bg-black/60 border border-gray-800 dark:border-gray-800 light:border-slate-200 p-3 shadow-xl"
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-gray-950 mb-3">
                    <img
                      src={showcaseBat.images[0]}
                      alt={showcaseBat.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] text-red-500 font-black uppercase">Grade 1 Willow</span>
                  <h4 className="text-xs font-bold text-white dark:text-white light:text-slate-900 truncate">AR Reserve Pro Bat</h4>
                  <div className="text-sm font-black text-white dark:text-white light:text-slate-900 mt-1">PKR {showcaseBat.price.toLocaleString()}</div>
                </div>
              )}

              {showcaseNet && (
                <div
                  onClick={() => onSelectProduct(showcaseNet)}
                  className="cursor-pointer group rounded-2xl overflow-hidden bg-black/60 border border-gray-800 dark:border-gray-800 light:border-slate-200 p-3 shadow-xl"
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-gray-950 mb-3">
                    <img
                      src={showcaseNet.images[0]}
                      alt={showcaseNet.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[10px] text-sports-accent font-black uppercase">Practice Cage</span>
                  <h4 className="text-xs font-bold text-white dark:text-white light:text-slate-900 truncate">Heavy Duty Batting Net</h4>
                  <div className="text-sm font-black text-white dark:text-white light:text-slate-900 mt-1">PKR {showcaseNet.price.toLocaleString()}</div>
                </div>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-sports-accent text-xs font-black uppercase tracking-wider">
              <Star className="w-4 h-4 fill-sports-accent" />
              <span>Championship Collection</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-white dark:text-white light:text-slate-900 mt-1">
              FEATURED PRODUCTS
            </h2>
          </div>
          <button
            onClick={() => goCatalog('all')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sports-accent hover:text-red-500"
          >
            <span>View All {PRODUCTS.length} Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={onSelectProduct} badge="Featured" />
          ))}
        </div>
      </section>

      {/* 5. BEST SELLERS — only products flagged isBestSeller in products.js */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-800 dark:border-gray-800 light:border-slate-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-sports-accent text-xs font-black uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>Most Ordered by Our Customers</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-white dark:text-white light:text-slate-900 mt-1">
              BEST SELLERS
            </h2>
          </div>
          <button
            onClick={() => goCatalog('all')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sports-accent hover:text-red-500"
          >
            <span>Shop the Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={onSelectProduct} badge="Best Seller" />
          ))}
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS (honest placeholder — no real reviews on file) */}
      <CustomerReviews />

      {/* 7. WHY SHOP WITH AR SPORTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-800 dark:border-gray-800 light:border-slate-200">
        <div className="text-center mb-8">
          <span className="text-xs font-black uppercase text-red-500 tracking-wider">
            Why AR Sports
          </span>
          <h2 className="text-2xl sm:text-4xl font-heading font-black text-white dark:text-white light:text-slate-900 mt-1">
            BUILT FOR THE GAME
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BUSINESS_CONFIG.features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-gray-800 dark:border-gray-800 light:border-slate-200 bg-[#1A1A1A] dark:bg-[#1A1A1A] light:bg-white p-5 space-y-2 hover:border-sports-accent/60 transition-all"
            >
              <CheckCircle2 className="w-5 h-5 text-red-500" />
              <h3 className="text-sm font-black text-white dark:text-white light:text-slate-900">{f.title}</h3>
              <p className="text-xs text-gray-400 dark:text-gray-400 light:text-slate-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CUSTOM JERSEY SHOWCASE BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-black via-[#171717] to-[#1F1F1F] border border-gray-800 p-8 sm:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl text-center lg:text-left">
            <span className="text-xs font-black uppercase text-red-500 tracking-wider">
              Sublimation Studio
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-black text-white leading-tight">
              DESIGN YOUR CUSTOM SQUAD KIT WITH A LIVE PREVIEW
            </h2>
            <p className="text-sm text-gray-300">
              Customize player name, jersey number, team colorway, and collar style with a live preview before placing your order via WhatsApp.
            </p>
            <button
              onClick={() => {
                setActivePage('customizer');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-7 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-red-700/20"
            >
              Open Custom Jersey Designer &rarr;
            </button>
          </div>

          <div className="w-full lg:w-96 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80"
              alt="Custom Team Jersey"
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 9. WHATSAPP ORDERING STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-sports-accent p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-white leading-tight">
              ORDER IN MINUTES ON WHATSAPP
            </h2>
            <p className="text-sm text-white/85 mt-1">
              Send your order to {BUSINESS_CONFIG.whatsappDisplay} — Cash on Delivery
              available on in-stock equipment. Custom team kits need a 50% advance deposit.
            </p>
          </div>
          <a
            href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent('Salam AR Sports! I want to place an order.')}`}
            target="_blank"
            rel="noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white text-sports-accent font-black text-sm tracking-wide shadow-xl hover:bg-gray-100 transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>

    </div>
  );
}
