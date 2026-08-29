import React from 'react';
import { Flame, ArrowRight, Sparkles } from 'lucide-react';
import { FlameSparkles } from './FlameSparkles';

export const BlastBanner: React.FC<{ onOrderNow: () => void }> = ({ onOrderNow }) => {
  return (
    <section className="relative py-16 sm:py-24 bg-black overflow-hidden border-y-2 border-[#FF5500]/30">
      {/* Huge Fiery Orange Gradient Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_50%,rgba(255,85,0,0.35),rgba(229,32,32,0.15)_40%,transparent_75%)] pointer-events-none" />
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Sparks and Embers */}
      <FlameSparkles count={20} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text & Call to Action */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-[#FF5500]/50 text-xs font-black uppercase tracking-widest text-[#FFD700]">
              <Flame className="w-3.5 h-3.5 fill-current text-[#FF5500]" />
              <span>Royapettah’s Midnight Craving Destination</span>
            </div>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-impact uppercase tracking-tight leading-none text-white">
              CRAVING SOMETHING <br />
              <span className="text-gradient-fire">CRISPY?</span>
            </h2>

            <p className="text-lg sm:text-xl md:text-2xl text-neutral-300 font-bold max-w-xl">
              Your next favourite bite is waiting. Freshly fried, piping hot, and drenched in bold flavours.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOrderNow}
                id="blast-banner-order-btn"
                className="w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-[#FF5500] via-[#FF3B00] to-[#E52020] text-white text-base sm:text-lg font-black tracking-wider uppercase shadow-2xl shadow-[#FF5500]/50 hover:shadow-[#FF5500]/80 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer group"
              >
                <Flame className="w-5 h-5 fill-current text-[#FFD700] group-hover:rotate-12 transition-transform" />
                <span>ORDER YOUR BLAST</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-neutral-400">
                <Sparkles className="w-4 h-4 text-[#FFD700]" />
                <span>Takeaway & Quick Table Service Available</span>
              </div>
            </div>
          </div>

          {/* Right Dramatic Breaking Out Fried Chicken & Fries Visual */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Glow backing */}
            <div className="absolute inset-0 bg-[#FF5500]/30 rounded-full blur-2xl scale-90 animate-pulse-flame" />

            <div className="relative group max-w-md w-full">
              {/* Main Image Frame with breakout angle */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-[#FF5500]/60 shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500 bg-neutral-900">
                <img
                  src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=80"
                  alt="Epic Fried Chicken at Blast Cafe"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Visual Banner badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-black/85 backdrop-blur-md border border-neutral-700 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[#FFD700] uppercase block">Fried Fresh Every Order</span>
                    <span className="text-sm font-black text-white">Blast 12-Spice Secret Crust</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#FF5500] text-white font-black text-xs">
                    ₹269
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
