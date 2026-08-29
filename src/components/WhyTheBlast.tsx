import React from 'react';
import { Flame, Utensils, IndianRupee, Zap, Heart, Star, Sparkles } from 'lucide-react';
import { STORE_INFO } from '../data/restaurantData';

export const WhyTheBlast: React.FC = () => {
  const reasons = [
    {
      id: 'fresh-crispy',
      icon: Flame,
      title: 'Fresh & Crispy',
      headline: 'Never Pre-Cooked',
      description: 'Freshly prepared food with every single order. Golden, crackling crunch on the outside, steaming juicy chicken on the inside.',
      gradient: 'from-[#FF5500] to-[#E52020]',
      glow: 'hover:shadow-[#FF5500]/25',
      border: 'hover:border-[#FF5500]',
      badge: '100% Fresh',
    },
    {
      id: 'loaded-flavours',
      icon: Utensils,
      title: 'Loaded Flavours',
      headline: 'Generous Portions',
      description: 'Generous portions packed with intense flavour. Nashville spices, melting cheddar cheese pools, and secret house-made blast sauces.',
      gradient: 'from-[#FF8C00] to-[#FF5500]',
      glow: 'hover:shadow-[#FF8C00]/25',
      border: 'hover:border-[#FF8C00]',
      badge: 'Maximum Flavour',
    },
    {
      id: 'easy-pocket',
      icon: IndianRupee,
      title: 'Easy on the Pocket',
      headline: '₹200–400 Average Spend',
      description: 'Great food without the premium price tag. Designed for students, foodies, and families looking for big indulgence at honest local prices.',
      gradient: 'from-[#FFD700] to-[#FF8C00]',
      glow: 'hover:shadow-[#FFD700]/25',
      border: 'hover:border-[#FFD700]',
      badge: 'Unbeatable Value',
    },
    {
      id: 'fast-service',
      icon: Zap,
      title: 'Fast Service',
      headline: 'Quick Kitchen Turnaround',
      description: 'Quick preparation and energetic, friendly service so you never have to wait long for your piping hot cravings.',
      gradient: 'from-[#FF3B00] to-[#E52020]',
      glow: 'hover:shadow-[#FF3B00]/25',
      border: 'hover:border-[#FF3B00]',
      badge: 'Hot & Swift',
    },
    {
      id: 'loved-royapettah',
      icon: Heart,
      title: 'Loved by Royapettah',
      headline: '4.9/5 Star Rating',
      description: 'Rated 4.9/5 by 234+ happy customers on Old VM Street. A celebrated neighborhood staple for fried chicken and burger lovers in Chennai.',
      gradient: 'from-[#E52020] to-[#FF5500]',
      glow: 'hover:shadow-[#E52020]/25',
      border: 'hover:border-[#E52020]',
      badge: '⭐ 4.9 Top Rated',
    },
  ];

  return (
    <section className="relative py-24 bg-[#0a0a0a] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-black uppercase tracking-wider text-[#FF5500] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>The Blast Difference</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black font-impact tracking-tight uppercase text-white mb-4">
            WHY <span className="text-gradient-fire">THE BLAST?</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg font-medium">
            Five reasons why Royapettah craves our fried chicken, burgers, and loaded fries every single day.
          </p>
        </div>

        {/* 5 Bold Icon Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === reasons.length - 1;
            return (
              <div
                key={item.id}
                className={`relative p-8 rounded-3xl bg-neutral-900/90 border border-neutral-800 transition-all duration-300 ${item.border} ${item.glow} hover:-translate-y-1.5 shadow-xl group flex flex-col justify-between ${
                  isLast ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} p-0.5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <div className="w-full h-full bg-neutral-950 rounded-[14px] flex items-center justify-center">
                        <Icon className="w-7 h-7 text-[#FFD700] group-hover:text-white transition-colors" />
                      </div>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-neutral-950 border border-neutral-800 text-[11px] font-extrabold text-neutral-300">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black font-display text-white group-hover:text-[#FF5500] transition-colors mb-1">
                    {item.title}
                  </h3>

                  <span className="text-xs font-bold text-[#FFD700] block mb-3 uppercase tracking-wider">
                    {item.headline}
                  </span>

                  <p className="text-sm text-neutral-400 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>

                {/* Bottom decorative accent */}
                <div className="mt-6 pt-4 border-t border-neutral-800/80 flex items-center gap-2 text-xs font-bold text-neutral-500 group-hover:text-neutral-300 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
                  <span>Royapettah Quality Standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
