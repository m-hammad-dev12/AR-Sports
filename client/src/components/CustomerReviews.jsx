import React from 'react';
import { MessageSquare, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/businessConfig';

// Customer Reviews — honest placeholder.
// No real customer reviews exist on file, so this section deliberately shows
// no quotes, names, star ratings or counts. It will feature genuine feedback
// once the store collects it.
export default function CustomerReviews() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-sports-accent text-xs font-black uppercase tracking-wider">
          <Star className="w-4 h-4" />
          <span>Customer Reviews</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-heading font-black text-white dark:text-white light:text-slate-900 mt-2">
          WHAT OUR PLAYERS SAY
        </h2>
        <p className="text-sm sm:text-base text-gray-400 dark:text-gray-400 light:text-slate-600 mt-3 leading-relaxed">
          We are collecting verified reviews from the clubs, teams and players
          who shop with us. Real customer feedback will appear here soon —
          no reviews have been published yet.
        </p>
      </div>

      <div className="mt-8 max-w-xl mx-auto rounded-3xl border border-dashed border-gray-700 dark:border-gray-700 light:border-slate-300 bg-[#1A1A1A] dark:bg-[#1A1A1A] light:bg-white p-8 text-center space-y-4 shadow-xl">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-sports-accent/15 border border-sports-accent/30 text-sports-accent flex items-center justify-center">
          <MessageSquare className="w-6 h-6" />
        </div>
        <p className="text-sm font-bold text-white dark:text-white light:text-slate-900">
          Bought from AR Sports? Be the first to share your experience.
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-400 light:text-slate-500 leading-relaxed">
          Send your feedback on WhatsApp and, with your permission, it will be
          featured here for future customers.
        </p>
        <a
          href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent('Salam AR Sports! I want to share my feedback / review about a product I bought.')}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs tracking-wide transition-all shadow-lg"
        >
          <MessageSquare className="w-4 h-4" />
          Share Your Review on WhatsApp
        </a>
      </div>
    </section>
  );
}
