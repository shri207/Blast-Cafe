import React from 'react';
import { Flame, MapPin, Sparkles, Phone, ArrowRight } from 'lucide-react';
import { STORE_INFO } from '../data/restaurantData';
import { FlameSparkles } from './FlameSparkles';

interface OrderCTAProps {
  onOrderOnline: () => void;
  onVisitUs: () => void;
}

export const OrderCTA: React.FC<OrderCTAProps> = ({ onOrderOnline, onVisitUs }) => {
  return (
    <section className="relative py-28 bg-gradient-to-b from-[#0a0a0a] via-[#120804] to-[#080808] border-t-2 border-[#FF5500]/40 overflow-hidden">
      {/* Fiery Core Explosion Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,85,0,0.3),rgba(229,32,32,0.1)_45%,transparent_70%)] pointer-events-none" />
      <FlameSparkles count={24} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-3xl p-8 sm:p-14 bg-neutral-950/80 border-2 border-neutral-800 shadow-2xl backdrop-blur-xl text-center space-y-8 overflow-hidden">
          
          {/* Floating background decorative food elements */}
          <div className="absolute -top-10 -left-10 w-44 h-44 rounded-full overflow-hidden opacity-25 pointer-events-none hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80"
              alt="Crispy Fried Chicken background"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full overflow-hidden opacity-25 pointer-events-none hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=400&q=80"
              alt="Loaded Fries background"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#FF5500]/20 to-[#E52020]/20 border border-[#FF5500]/40 text-xs font-black uppercase tracking-widest text-[#FFD700]">
            <Flame className="w-4 h-4 fill-current text-[#FF5500]" />
            <span>Royapettah’s Midnight Hotspot</span>
          </div>

          <div className="space-y-3">
            <h2 className="text-4xl sm:text-7xl font-black font-impact tracking-tight uppercase text-white leading-none">
              YOUR CRAVINGS <span className="text-gradient-fire">CALLED.</span>
            </h2>
            <p className="text-xl sm:text-2xl font-bold text-neutral-300">
              We think you should answer.
            </p>
          </div>

          <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto font-medium">
            Hot crispy fried chicken drumsticks, Nashville cheese loaded fries, and ice-cold Biscoff shakes ready for instant counter takeaway or cozy dine-in.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={onOrderOnline}
              id="order-cta-online-btn"
              className="w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-[#FF5500] via-[#FF3B00] to-[#E52020] text-white text-base sm:text-lg font-black tracking-wider uppercase shadow-2xl shadow-[#FF5500]/50 hover:shadow-[#FF5500]/80 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Flame className="w-5 h-5 fill-current text-[#FFD700]" />
              <span>🔥 ORDER ONLINE</span>
            </button>

            <button
              onClick={onVisitUs}
              id="order-cta-visit-btn"
              className="w-full sm:w-auto px-10 py-4 rounded-full bg-neutral-900 hover:bg-neutral-800 border-2 border-neutral-700 hover:border-[#FF5500] text-white text-base sm:text-lg font-bold tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <MapPin className="w-5 h-5 text-[#FFD700]" />
              <span>📍 VISIT US</span>
            </button>
          </div>

          {/* Quick info footer */}
          <div className="pt-6 border-t border-neutral-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-400 font-semibold">
            <span>⭐ 4.9 Rated (234+ Reviews)</span>
            <span>·</span>
            <span>📍 No. 157, Old VM St, Royapettah</span>
            <span>·</span>
            <span>📞 Call: {STORE_INFO.phoneDisplay}</span>
          </div>

        </div>
      </div>
    </section>
  );
};
