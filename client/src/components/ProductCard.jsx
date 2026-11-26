import React from 'react';

// Shared premium product card — used by the home Featured / Best Seller
// sections. Images keep a fixed 4:3 ratio with object-cover so the reused
// Unsplash photos never distort. Clicking a card opens the product detail.
export default function ProductCard({ product, onSelect, badge }) {
  return (
    <article
      onClick={() => onSelect(product)}
      className="group bg-[#1A1A1A] dark:bg-[#1A1A1A] light:bg-white rounded-2xl overflow-hidden border border-gray-800 dark:border-gray-800 light:border-slate-200 hover:border-sports-accent/70 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-950">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {badge && (
            <span className="bg-sports-accent text-white text-[10px] font-black uppercase px-2.5 py-1 rounded shadow-md tracking-wider">
              {badge}
            </span>
          )}
          {product.customizable && (
            <span className="bg-white text-black text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-md">
              Customizable
            </span>
          )}
        </div>
        <span className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-sm text-gray-200 text-[10px] font-bold px-2.5 py-1 rounded-md border border-white/10">
          {product.subcategory}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[11px] uppercase text-red-500 font-extrabold tracking-wider">
            {product.game || product.category}
          </span>
          <h3 className="text-sm font-bold text-white dark:text-white light:text-slate-900 mt-1 group-hover:text-sports-accent transition-colors line-clamp-2">
            {product.name}
          </h3>
        </div>

        <div className="pt-4 mt-3 border-t border-gray-800 dark:border-gray-800 light:border-slate-200 flex items-center justify-between">
          <div>
            <div className="text-base font-black text-white dark:text-white light:text-slate-900">
              PKR {product.price.toLocaleString()}
            </div>
            {product.originalPrice && (
              <span className="text-xs text-gray-500 line-through">
                PKR {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <span className="text-xs font-bold text-gray-400 group-hover:text-sports-accent flex items-center gap-1">
            Details &rarr;
          </span>
        </div>
      </div>
    </article>
  );
}
