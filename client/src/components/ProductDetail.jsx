import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ShoppingCart,
  MessageSquare,
  ShieldCheck,
  Truck,
  Sparkles,
} from 'lucide-react';
import ProductImageViewer from './ProductImageViewer';
import { BUSINESS_CONFIG } from '../data/businessConfig';
import { useCart } from '../context/CartContext';

export default function ProductDetail({ product, onBack, onOpenCart, onOpenCustomizer }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, {
      quantity,
      size: selectedSize,
      color: selectedColor
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const handleDirectWhatsAppOrder = () => {
    const text = `Salam AR Sports!\n\nI want to order the following sports equipment:\n- Product: ${product.name} (${product.id})\n- Price: PKR ${product.price.toLocaleString()}\n- Quantity: ${quantity}\n- Size: ${selectedSize || 'Standard'}\n- Color: ${selectedColor || 'Standard'}\n- Total Value: PKR ${(product.price * quantity).toLocaleString()}\n\nPlease confirm availability and dispatch to my city.`;
    window.open(`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 transition-colors duration-200">

      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-400 dark:text-gray-400 light:text-slate-600 hover:text-sports-accent transition-colors mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Equipment Catalog</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

        {/* Left Column: Product photo gallery */}
        <div className="lg:col-span-7">
          <ProductImageViewer
            images={product.images}
            name={product.name}
            customizable={product.customizable}
          />
          <p className="text-[11px] text-gray-500 mt-3 leading-relaxed">
            Photos are representative product images. For the exact colour,
            size or variant in stock, confirm with the showroom on WhatsApp
            before ordering.
          </p>
        </div>

        {/* Right Column: Pricing & Options */}
        <div className="lg:col-span-5 space-y-6">

          <div>
            <span className="text-xs font-black uppercase text-red-500 tracking-wider">
              {product.category} &bull; {product.subcategory}
            </span>
            <h1 className="text-2xl sm:text-4xl font-heading font-black text-white dark:text-white light:text-slate-900 mt-1">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mt-2 text-xs text-gray-400 dark:text-gray-400 light:text-slate-500 font-medium">
              <span className="text-red-500 font-bold">In Stock</span>
              <span>&bull;</span>
              <span>Product code: {product.id}</span>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#1A1A1A] dark:bg-[#1A1A1A] light:bg-slate-50 border border-gray-800 dark:border-gray-800 light:border-slate-200 flex items-center justify-between shadow-lg">
            <div>
              <div className="text-3xl font-heading font-black text-white dark:text-white light:text-slate-900">
                PKR {product.price.toLocaleString()}
              </div>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through">
                  PKR {product.originalPrice.toLocaleString()} (Save PKR {(product.originalPrice - product.price).toLocaleString()})
                </span>
              )}
            </div>
            <span className="px-3.5 py-1.5 bg-sports-accent/15 text-sports-accent border border-sports-accent/30 text-xs font-black rounded-full">
              Cash on Delivery Eligible
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-300 dark:text-gray-300 light:text-slate-600 leading-relaxed font-normal">
            {product.description}
          </p>

          {/* Key Specifications Bullet List */}
          {product.features && (
            <div className="space-y-2 bg-[#1A1A1A] dark:bg-[#1A1A1A] light:bg-slate-50 p-4 rounded-2xl border border-gray-800 dark:border-gray-800 light:border-slate-200 text-xs text-gray-300 dark:text-gray-300 light:text-slate-700">
              <span className="font-black text-white dark:text-white light:text-slate-900 block uppercase tracking-wide">
                Championship Specifications:
              </span>
              <ul className="space-y-1.5 list-disc list-inside">
                {product.features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-gray-300 dark:text-gray-300 light:text-slate-700 block">
                Select Option / Size:
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      selectedSize === s
                        ? 'bg-sports-accent text-white shadow-lg shadow-red-700/30 font-black'
                        : 'bg-gray-800 dark:bg-gray-800 light:bg-slate-200 text-gray-300 dark:text-gray-300 light:text-slate-800 hover:bg-gray-700'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-black uppercase text-gray-300 dark:text-gray-300 light:text-slate-700 block">
                Color Edition:
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      selectedColor === c
                        ? 'bg-red-600 text-white shadow-lg shadow-red-700/30 font-black'
                        : 'bg-gray-800 dark:bg-gray-800 light:bg-slate-200 text-gray-300 dark:text-gray-300 light:text-slate-800 hover:bg-gray-700'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Customizer Prompt if product is customizable */}
          {product.customizable && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-red-950/40 via-black to-[#1A1A1A] border border-red-600/40 space-y-2 shadow-lg">
              <div className="flex items-center gap-2 text-red-500 font-black text-xs uppercase tracking-wide">
                <Sparkles className="w-4 h-4" />
                <span>Customize player name, squad number & collar?</span>
              </div>
              <p className="text-xs text-gray-300">
                Open the custom jersey designer to set up this kit with a live
                preview before ordering.
              </p>
              <button
                onClick={onOpenCustomizer}
                className="mt-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-black rounded-xl shadow-md transition-all inline-flex items-center gap-1.5"
              >
                Launch Custom Jersey Designer &rarr;
              </button>
            </div>
          )}

          {/* Quantity Controls */}
          <div className="flex items-center gap-4 pt-2">
            <span className="text-xs font-black uppercase text-gray-300 dark:text-gray-300 light:text-slate-700">Quantity:</span>
            <div className="flex items-center bg-gray-900 dark:bg-gray-900 light:bg-slate-100 rounded-xl border border-gray-700 dark:border-gray-700 light:border-slate-300">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3.5 py-1.5 text-gray-300 dark:text-gray-300 light:text-slate-800 hover:text-white font-bold"
              >
                -
              </button>
              <span className="px-4 py-1.5 text-sm font-black text-white dark:text-white light:text-slate-900">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3.5 py-1.5 text-gray-300 dark:text-gray-300 light:text-slate-800 hover:text-white font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-4 border-t border-gray-800 dark:border-gray-800 light:border-slate-200">
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-2xl font-black text-sm tracking-wide transition-all shadow-xl flex items-center justify-center gap-2 ${
                justAdded
                  ? 'bg-red-600 text-white'
                  : 'bg-sports-accent hover:bg-sports-accentHover text-white shadow-red-700/30'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>Added to Shopping Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Shopping Cart</span>
                </>
              )}
            </button>

            <button
              onClick={handleDirectWhatsAppOrder}
              className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm tracking-wide transition-all shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Instant Order on WhatsApp</span>
            </button>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-2 gap-3 pt-4 text-[11px] text-gray-400 dark:text-gray-400 light:text-slate-500 font-medium">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#1A1A1A] dark:bg-[#1A1A1A] light:bg-slate-50 border border-gray-800 dark:border-gray-800 light:border-slate-200">
              <Truck className="w-4 h-4 text-red-500" />
              <span>Nationwide Safe Courier</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#1A1A1A] dark:bg-[#1A1A1A] light:bg-slate-50 border border-gray-800 dark:border-gray-800 light:border-slate-200">
              <ShieldCheck className="w-4 h-4 text-sports-accent" />
              <span>Authentic Handcrafted Gear</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
