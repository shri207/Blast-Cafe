import React from 'react';
import { Flame, Sparkles, Zap, Heart, CheckCircle2, Clock, MapPin, Smile } from 'lucide-react';
import { FlameSparkles } from './FlameSparkles';

export const AboutIntro: React.FC<{ onExploreMenu: () => void }> = ({ onExploreMenu }) => {
  const features = [
    {
      icon: Flame,
      title: 'Freshly Prepared Food',
      desc: 'Never pre-fried or heat-lamped. Every piece of chicken and batch of fries goes into the fryer upon your order.',
      color: 'text-[#FF5500]',
      bg: 'bg-[#FF5500]/10',
      border: 'border-[#FF5500]/30',
    },
    {
      icon: Zap,
      title: 'Generous Portions',
      desc: 'Heaping loaded fries sharing boxes, thick multi-layered burgers, and jumbo tubs made to satisfy massive hunger.',
      color: 'text-[#FFD700]',
      bg: 'bg-[#FFD700]/10',
      border: 'border-[#FFD700]/30',
    },
    {
      icon: Heart,
      title: 'Affordable Pricing',
      desc: 'Pocket-friendly gourmet fast food ranging just ₹200–400 per person. Premium quality without the hefty price tag.',
      color: 'text-[#E52020]',
      bg: 'bg-[#E52020]/10',
      border: 'border-[#E52020]/30',
    },
    {
      icon: Clock,
      title: 'Quick Hot Service',
      desc: 'Fast kitchen turnarounds for busy students, families, and evening hangout squads on Old VM Street.',
      color: 'text-amber-400',
      bg: 'bg-amber-400/10',
      border: 'border-amber-400/30',
    },
    {
      icon: Smile,
      title: 'Friendly Staff & Vibe',
      desc: 'Welcoming team who remember your favourite spice levels, extra dips, and custom shake requests.',
      color: 'text-orange-400',
      bg: 'bg-orange-400/10',
      border: 'border-orange-400/30',
    },
    {
      icon: MapPin,
      title: 'Casual Hangout Atmosphere',
      desc: 'Royapettah’s cozy evening retreat for after-college chats, sports match cravings, and takeaway feasts.',
      color: 'text-yellow-400',
      bg: 'bg-yellow-400/10',
      border: 'border-yellow-400/30',
    },
  ];

  return (
    <section id="about" className="relative py-20 bg-[#0c0c0c] border-y border-neutral-800/80 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5500]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E52020]/10 rounded-full blur-3xl pointer-events-none" />
      <FlameSparkles count={12} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-bold uppercase tracking-wider text-[#FF5500]">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>The Blast Story</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black font-impact uppercase tracking-tight leading-none text-white">
              WELCOME TO <span className="text-gradient-fire">THE BLAST</span>
            </h2>

            <div className="p-4 rounded-2xl bg-neutral-900/60 border-l-4 border-[#FF5500] text-lg sm:text-xl font-bold text-white tracking-wide">
              “Big flavours. Crispy bites. Serious cravings.”
            </div>

            <p className="text-base sm:text-lg text-neutral-300 font-normal leading-relaxed">
              Located in the vibrant heart of Royapettah on Old VM Street, <strong className="text-white font-bold">Blast Cafe</strong> was born out of one simple obsession: creating the crispiest, most flavour-packed fried chicken and street-style fast food in Chennai.
            </p>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Whether you’re craving our legendary Nashville hot loaded fries dripping with jalapeño cheese, sinking your teeth into a monster chicken burger, or cooling down with a thick Lotus Biscoff shake, we bring you generous portions, blazing fresh food, and unbeatable prices that keep Royapettah coming back every night.
            </p>

            {/* Feature Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {features.map((f, index) => {
                const Icon = f.icon;
                return (
                  <div
                    key={index}
                    className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800/80 hover:border-neutral-700 transition flex items-start gap-3"
                  >
                    <div className={`p-2 rounded-lg ${f.bg} ${f.border} ${f.color} flex-shrink-0 mt-0.5`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-white">{f.title}</h4>
                      <p className="text-[11px] sm:text-xs text-neutral-400 leading-snug mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                onClick={onExploreMenu}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 border border-[#FF5500]/50 hover:bg-[#FF5500] text-white text-sm font-black tracking-wider uppercase transition duration-200 group"
              >
                <span>Check Our Menu & Specials</span>
                <Sparkles className="w-4 h-4 text-[#FFD700] group-hover:rotate-12 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Visual Image & Floating Badges */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-neutral-800 bg-neutral-900 shadow-2xl group">
              <img
                src="https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80"
                alt="Fresh Fried Chicken Tenders at Blast Cafe Royapettah"
                referrerPolicy="no-referrer"
                className="w-full h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Overlay Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#FF5500] text-black font-black text-xs uppercase tracking-wider">
                    Royapettah Secret
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-neutral-700 text-white font-bold text-xs">
                    ₹200–400 / Person
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black font-display text-white">
                  Freshly Prepared In Every Single Order
                </h3>
                <p className="text-xs text-neutral-300">
                  No shortcuts. 100% real buttermilk marinade, crispy batter, custom dips.
                </p>
              </div>

              {/* Floating Top Badge */}
              <div className="absolute top-4 right-4 bg-neutral-950/90 backdrop-blur-md border border-neutral-700/80 px-4 py-2.5 rounded-2xl flex items-center gap-2 shadow-xl animate-float">
                <div className="w-8 h-8 rounded-full bg-[#FF5500] flex items-center justify-center font-black text-white text-xs">
                  4.9★
                </div>
                <div>
                  <div className="text-xs font-black text-white">234+ Reviews</div>
                  <div className="text-[10px] text-neutral-400 font-semibold">Google Verified</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
