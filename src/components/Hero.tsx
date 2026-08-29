import React from 'react';
import { Logo } from './Logo';
import { FlameSparkles } from './FlameSparkles';
import { Flame, Star, Sparkles, ArrowRight, Utensils, Zap, MapPin } from 'lucide-react';
import { STORE_INFO } from '../data/restaurantData';

interface HeroProps {
  onOrderNow: () => void;
  onExploreMenu: () => void;
  onSelectCategory: (category: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOrderNow,
  onExploreMenu,
  onSelectCategory,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden bg-[#080808]"
    >
      {/* Fiery Background Layers & Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,rgba(255,85,0,0.22),rgba(229,32,32,0.08)_50%,transparent_80%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] bg-gradient-to-b from-[#ff5500]/15 via-[#ffaa00]/10 to-transparent blur-3xl pointer-events-none" />
      
      {/* Bottom fade into content */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />

      {/* Floating Sparkles & Embers */}
      <FlameSparkles count={24} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Top Location Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800 backdrop-blur-md mb-6 animate-float">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5500] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5500]" />
            </span>
            <MapPin className="w-3.5 h-3.5 text-[#FFD700]" />
            <span className="text-xs font-bold tracking-wide uppercase text-neutral-300">
              Royapettah, Chennai · Old VM Street
            </span>
            <span className="text-neutral-600">|</span>
            <span className="text-xs font-bold text-[#FFD700]">Open Till 10:30 PM</span>
          </div>

          {/* Prominent Blast Cafe Logo in Center */}
          <div className="mb-4 transform hover:scale-105 transition-transform duration-300">
            <Logo size="hero" animated={true} />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-impact tracking-tight uppercase max-w-5xl leading-[0.95] mb-5">
            <span className="block text-white drop-shadow-md">BOLD. CRISPY.</span>
            <span className="block text-gradient-fire drop-shadow-lg">
              BLASTED WITH FLAVOUR.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg md:text-xl text-neutral-300 max-w-2xl font-medium leading-relaxed mb-8">
            Freshly fried chicken, loaded fries, juicy burgers & irresistible shakes — made for serious cravings.
          </p>

          {/* Two Prominent Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-8">
            <button
              onClick={onOrderNow}
              id="hero-order-now-btn"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5500] via-[#FF3B00] to-[#E52020] text-white text-base md:text-lg font-black tracking-wider uppercase shadow-xl shadow-[#FF5500]/40 hover:shadow-[#FF5500]/70 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer group"
            >
              <Flame className="w-5 h-5 fill-current text-[#FFD700] group-hover:rotate-12 transition-transform" />
              <span>ORDER NOW 🍗</span>
            </button>

            <button
              onClick={onExploreMenu}
              id="hero-explore-menu-btn"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-neutral-900/90 hover:bg-neutral-800 border-2 border-neutral-700 hover:border-[#FF5500] text-white text-base md:text-lg font-bold tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <Utensils className="w-4 h-4 text-[#FFD700] group-hover:rotate-12 transition-transform" />
              <span>EXPLORE MENU</span>
              <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Trust Badge Underneath */}
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 px-6 py-2.5 rounded-2xl bg-neutral-950/80 border border-neutral-800/80 backdrop-blur-md text-xs sm:text-sm font-bold text-neutral-200 mb-12 shadow-lg">
            <div className="flex items-center gap-1.5 text-[#FFD700]">
              <Star className="w-4 h-4 fill-current text-[#FFD700]" />
              <span className="text-white font-extrabold">{STORE_INFO.rating}</span>
              <span className="text-neutral-400 font-normal">Rated</span>
            </div>
            <span className="hidden sm:inline text-neutral-700">·</span>
            <div className="flex items-center gap-1.5 text-neutral-300">
              <Sparkles className="w-4 h-4 text-[#FF5500]" />
              <span>{STORE_INFO.totalReviews}+ Google Reviews</span>
            </div>
            <span className="hidden sm:inline text-neutral-700">·</span>
            <div className="flex items-center gap-1.5 text-neutral-300">
              <Zap className="w-4 h-4 text-[#FFD700]" />
              <span>{STORE_INFO.priceRange}</span>
            </div>
          </div>

          {/* Hero Appetizing Food Spread Visual Matrix */}
          <div className="w-full max-w-6xl mt-2 relative">
            <div className="relative rounded-3xl p-3 sm:p-5 bg-gradient-to-b from-neutral-900/90 to-neutral-950 border border-neutral-800/80 shadow-2xl overflow-hidden">
              {/* Background ambient lighting */}
              <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#FF5500]/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#E52020]/20 rounded-full blur-3xl pointer-events-none" />

              {/* Spread Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 relative z-10">
                {/* 1. Crispy Fried Chicken */}
                <div
                  onClick={() => onSelectCategory('fried-chicken')}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-neutral-800 hover:border-[#FF5500] transition-all duration-300 cursor-pointer"
                >
                  <img
                    src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
                    alt="Crispy Fried Chicken"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-3.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#FFD700] flex items-center gap-1">
                      <Flame className="w-3 h-3 fill-current text-[#FF5500]" />
                      Crunchy Hot
                    </span>
                    <h2 className="text-xs sm:text-sm font-extrabold text-white group-hover:text-[#FF5500] transition-colors">
                      Fried Chicken
                    </h2>
                  </div>
                </div>

                {/* 2. Nashville Loaded Fries */}
                <div
                  onClick={() => onSelectCategory('loaded-fries')}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-neutral-800 hover:border-[#FF5500] transition-all duration-300 cursor-pointer"
                >
                  <img
                    src="https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80"
                    alt="Nashville Loaded Fries"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-3.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#FF5500] flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#FFD700]" />
                      Royapettah Must-Try
                    </span>
                    <h2 className="text-xs sm:text-sm font-extrabold text-white group-hover:text-[#FF5500] transition-colors">
                      Nashville Loaded Fries
                    </h2>
                  </div>
                </div>

                {/* 3. Juicy Chicken Burgers */}
                <div
                  onClick={() => onSelectCategory('burgers')}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-neutral-800 hover:border-[#FF5500] transition-all duration-300 cursor-pointer"
                >
                  <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
                    alt="Blast Monster Chicken Burger"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-3.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#FFD700]">
                      Double Crunch
                    </span>
                    <h2 className="text-xs sm:text-sm font-extrabold text-white group-hover:text-[#FF5500] transition-colors">
                      Blast Burgers
                    </h2>
                  </div>
                </div>

                {/* 4. Lotus Biscoff Milkshakes & Mojitos */}
                <div
                  onClick={() => onSelectCategory('shakes')}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-neutral-800 hover:border-[#FF5500] transition-all duration-300 cursor-pointer"
                >
                  <img
                    src="https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
                    alt="Lotus Biscoff Shake"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-3.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#FFD700]">
                      Thick & Creamy
                    </span>
                    <h2 className="text-xs sm:text-sm font-extrabold text-white group-hover:text-[#FF5500] transition-colors">
                      Biscoff Shakes & Mojitos
                    </h2>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Feature Strip */}
              <div className="mt-4 pt-3 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400 font-semibold px-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF5500]" />
                  <span>Fresh Batch Fried On Order</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FFD700]" />
                  <span>No Reused Oils</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E52020]" />
                  <span>Halal Prepared & 100% Whole Meat</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Royapettah Quick Takeaway & Dine</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
