import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';
import { Eye, X, Sparkles, Flame, Camera } from 'lucide-react';

export const FoodGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  return (
    <section id="gallery" className="relative py-24 bg-[#0a0a0a] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-black uppercase tracking-wider text-[#FFD700] mb-3">
            <Camera className="w-3.5 h-3.5 text-[#FF5500]" />
            <span>Visual Feast</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black font-impact tracking-tight uppercase text-white mb-4">
            GET A TASTE <span className="text-gradient-fire">BEFORE YOU ARRIVE</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg font-medium">
            Take a peek at our sizzling fried chicken batches, loaded fries boxes, decadent shakes, and cozy Royapettah café vibe.
          </p>
        </div>

        {/* Gallery Filter Chips */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'chicken', label: '🍗 Fried Chicken & Pizza' },
            { id: 'fries', label: '🍟 Loaded Fries' },
            { id: 'burgers', label: '🍔 Burgers' },
            { id: 'drinks', label: '🥤 Shakes & Mojitos' },
            { id: 'vibe', label: '📍 Royapettah Vibe' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wide transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#FF5500] to-[#E52020] text-white shadow-md shadow-[#FF5500]/30 scale-105'
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Masonry-like Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 auto-rows-[220px]">
          {filteredGallery.map((item, index) => {
            // Vary row spans for dynamic masonry feel
            const isSpan2 = index % 3 === 0 || item.aspect === 'tall';
            const isColSpan2 = index === 1;

            return (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className={`group relative rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800/80 hover:border-[#FF5500] transition-all duration-500 cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-[#FF5500]/25 ${
                  isSpan2 ? 'row-span-2' : 'row-span-1'
                } ${isColSpan2 ? 'sm:col-span-2' : 'col-span-1'}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#FF5500] text-white font-black text-[10px] uppercase tracking-wider shadow-md">
                      {item.tag}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-neutral-700 flex items-center justify-center text-white">
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-black font-display text-white leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-neutral-300 line-clamp-2 mt-1 font-medium">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 border border-neutral-700 text-white hover:bg-[#FF5500] transition flex items-center justify-center"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh]">
              <div className="md:col-span-8 bg-black flex items-center justify-center">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
              </div>

              <div className="md:col-span-4 p-6 flex flex-col justify-between space-y-4 bg-neutral-950">
                <div className="space-y-3">
                  <span className="px-3 py-1 rounded-full bg-[#FF5500] text-white font-black text-xs uppercase tracking-wider inline-block">
                    {lightboxItem.tag}
                  </span>
                  <h3 className="text-2xl font-black font-display text-white">
                    {lightboxItem.title}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed font-medium">
                    {lightboxItem.caption}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-800">
                  <div className="text-xs text-neutral-400 font-semibold mb-3">
                    Available fresh for Dine-in & Takeaway in Royapettah, Chennai.
                  </div>
                  <button
                    onClick={() => setLightboxItem(null)}
                    className="w-full py-3 rounded-full bg-gradient-to-r from-[#FF5500] to-[#E52020] text-white font-bold text-xs uppercase tracking-wider"
                  >
                    Back to Gallery
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
