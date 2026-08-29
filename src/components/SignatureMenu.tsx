import React, { useState } from 'react';
import { MenuItem, SpiceLevel } from '../types';
import { MENU_ITEMS } from '../data/restaurantData';
import { Flame, Plus, Search, Sparkles, Check, Info, Star } from 'lucide-react';

interface SignatureMenuProps {
  onAddToCart: (item: MenuItem, quantity?: number, selectedOptions?: string[]) => void;
  onOpenItemModal: (item: MenuItem) => void;
}

export const SignatureMenu: React.FC<SignatureMenuProps> = ({
  onAddToCart,
  onOpenItemModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: '🔥 All Items' },
    { id: 'fried-chicken', label: '🍗 Fried Chicken' },
    { id: 'loaded-fries', label: '🍟 Loaded Fries' },
    { id: 'burgers', label: '🍔 Blast Burgers' },
    { id: 'popcorn', label: '🍿 Popcorn & Bites' },
    { id: 'pizza', label: '🍕 Chicken Pizza' },
    { id: 'shakes', label: '🥤 Biscoff Shakes' },
    { id: 'mojitos', label: '🍹 Mojitos' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    onAddToCart(item, 1);
    setAddedItemId(item.id);
    setTimeout(() => {
      setAddedItemId(null);
    }, 1200);
  };

  const getSpiceBadge = (spice?: SpiceLevel) => {
    switch (spice) {
      case 'mild':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            Mild
          </span>
        );
      case 'spicy':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/20 text-orange-400 border border-orange-500/40">
            <Flame className="w-2.5 h-2.5 fill-current" /> Spicy
          </span>
        );
      case 'fiery':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/40">
            <Flame className="w-2.5 h-2.5 fill-current" /> Fiery
          </span>
        );
      case 'extra-blast':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-sm shadow-red-500/50">
            🔥 Extra Blast
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="menu" className="relative py-24 bg-[#080808]">
      {/* Glow background accents */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#FF5500]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-bold uppercase tracking-wider text-[#FFD700] mb-3">
            <Flame className="w-3.5 h-3.5 fill-current text-[#FF5500]" />
            <span>Royapettah’s Hottest Menu</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black font-impact tracking-tight uppercase text-white mb-4">
            FAN FAVOURITES <span className="text-gradient-fire">🔥</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg font-medium">
            Hand-battered fried chicken, loaded sharing trays, artisan brioche burgers, and thick shakes prepared fresh on order.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="space-y-4 mb-12">
          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chicken, burgers, biscoff shake, fries..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-neutral-900/90 border border-neutral-800 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF5500] focus:ring-1 focus:ring-[#FF5500] transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none px-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold tracking-wide uppercase transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FF5500] to-[#E52020] text-white shadow-lg shadow-[#FF5500]/30 scale-105'
                      : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-neutral-900/50 rounded-3xl border border-neutral-800">
            <Flame className="w-12 h-12 text-neutral-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white">No menu items found</h3>
            <p className="text-xs text-neutral-400 mt-1">Try searching for something else or reset your filter.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#FF5500] text-white text-xs font-bold uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const isJustAdded = addedItemId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => onOpenItemModal(item)}
                  className="group relative rounded-3xl bg-neutral-900/90 border border-neutral-800/90 hover:border-[#FF5500] transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#FF5500]/20 hover:-translate-y-1 cursor-pointer"
                >
                  {/* Top Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-950">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-black/40" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                      <div className="flex items-center gap-1.5">
                        {item.isBestseller && (
                          <span className="px-2.5 py-1 rounded-full bg-[#FF5500] text-white font-black text-[10px] uppercase tracking-wider shadow-md">
                            Bestseller
                          </span>
                        )}
                        {item.isSignature && (
                          <span className="px-2.5 py-1 rounded-full bg-[#FFD700] text-black font-black text-[10px] uppercase tracking-wider shadow-md">
                            Signature
                          </span>
                        )}
                      </div>
                      <div>{getSpiceBadge(item.spiceLevel)}</div>
                    </div>

                    {/* Portion Size Tag if available */}
                    {item.portionSize && (
                      <div className="absolute bottom-2 left-3 bg-black/70 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-neutral-800 text-[10px] font-semibold text-neutral-300">
                        {item.portionSize}
                      </div>
                    )}
                  </div>

                  {/* Card Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF5500]">
                          {item.categoryLabel}
                        </span>
                        {item.isVeg && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold border border-emerald-500 text-emerald-400">
                            100% VEG
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-extrabold text-white group-hover:text-[#FF5500] transition-colors leading-tight line-clamp-1">
                        {item.name}
                      </h3>

                      <p className="text-xs text-neutral-400 line-clamp-2 mt-1.5 leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>

                    {/* Price & Action Button Footer */}
                    <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl font-black font-display text-white">
                            ₹{item.price}
                          </span>
                          {item.originalPrice && (
                            <span className="text-xs text-neutral-500 line-through font-semibold">
                              ₹{item.originalPrice}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-neutral-400 block font-semibold">
                          Fresh hot batch
                        </span>
                      </div>

                      <button
                        onClick={(e) => handleQuickAdd(e, item)}
                        className={`px-4 py-2.5 rounded-full text-xs font-black tracking-wider uppercase flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                          isJustAdded
                            ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/40 scale-105'
                            : 'bg-gradient-to-r from-[#FF5500] to-[#E52020] hover:from-[#FF6B00] hover:to-[#FF3B00] text-white shadow-md shadow-[#FF5500]/25 hover:shadow-[#FF5500]/50'
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>ADDED!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 stroke-[3]" />
                            <span>ADD TO ORDER</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
