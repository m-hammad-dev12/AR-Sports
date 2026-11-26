import React, { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';

// Product photo gallery — replaces the old procedural "3D viewer".
// There are no real .glb product models in this repo (the old viewer only
// rendered box/cylinder jersey shapes), so the detail page now shows the
// product's real photos with a thumbnail strip and a zoom view.
export default function ProductImageViewer({ images = [], name, customizable }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const active = images[selectedImage] || images[0];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gray-950 border border-gray-800 dark:border-gray-800 light:border-slate-200 shadow-2xl group">
        <img
          src={active}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button
          onClick={() => setIsZoomOpen(true)}
          className="absolute bottom-4 right-4 bg-black/70 hover:bg-black/90 text-white p-2.5 rounded-xl border border-white/20 backdrop-blur-md text-xs font-bold flex items-center gap-1.5 transition-all shadow-xl"
          title="Zoom product photo"
        >
          <ZoomIn className="w-4 h-4" />
          <span>Zoom Photo</span>
        </button>
        {customizable && (
          <div className="absolute top-4 left-4 bg-sports-accent text-white text-[11px] font-black uppercase px-3 py-1 rounded-full shadow-lg">
            Sublimation Customizable
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pt-1">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              aria-label={`View photo ${idx + 1} of ${name}`}
              className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                selectedImage === idx
                  ? 'border-sports-accent shadow-lg scale-105'
                  : 'border-gray-800 dark:border-gray-800 light:border-slate-200 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {isZoomOpen && (
        <div
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          role="dialog"
          aria-label={`Zoomed photo of ${name}`}
        >
          <button
            onClick={() => setIsZoomOpen(false)}
            aria-label="Close zoom view"
            className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl border border-white/20">
            <img src={active} alt={name} className="w-full h-full object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
