import React, { useState } from 'react';
import { COMBO_DEALS } from '../data/restaurantData';
import { ComboDeal } from '../types';
import { Flame, Sparkles, Plus, Check, Gift, Users, Tag } from 'lucide-react';

interface SpecialOffersProps {
  onAddCombo: (combo: ComboDeal) => void;
}

export const SpecialOffers: React.FC<SpecialOffersProps> = ({ onAddCombo }) => {
  const [addedComboId, setAddedComboId] = useState<string | null>(null);

  const handleAdd = (combo: ComboDeal) => {
    onAddCombo(combo);
    setAddedComboId(combo.id);
    setTimeout(() => {
      setAddedComboId(null);
    }, 1500);
  };

  return (
    <section id="deals" className="relative py-24 bg-[#080808] border-t border-neutral-800">
      {/* Ambient background orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#FF5500]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#FFD700]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-black uppercase tracking-wider text-[#FF5500] mb-3">
            <Gift className="w-3.5 h-3.5 text-[#FFD700]" />
            <span>Value Deals & Combos</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black font-impact tracking-tight uppercase text-white mb-4">
            MORE FOOD. MORE FUN. <br />
            <span className="text-gradient-fire">MORE BLAST.</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg font-medium">
            Satisfying everyday hunger blasts, sharing feast boxes, and customer loyalty perks designed for serious cravings.
          </p>
        </div>

        {/* Combo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COMBO_DEALS.map((combo) => {
            const isAdded = addedComboId === combo.id;
            const isLoyalty = combo.id === 'combo-loyalty-pass';

            return (
              <div
                key={combo.id}
                className="relative rounded-3xl bg-neutral-900/95 border-2 border-neutral-800 hover:border-[#FF5500] transition-all duration-300 overflow-hidden shadow-2xl hover:shadow-2xl hover:shadow-[#FF5500]/25 group flex flex-col justify-between"
              >
                {/* Header Image & Badge */}
                <div className="relative aspect-[16/9] sm:aspect-[2/1] overflow-hidden bg-neutral-950">
                  <img
                    src={combo.image}
                    alt={combo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FF5500] to-[#E52020] text-white font-black text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 fill-current text-[#FFD700]" />
                      {combo.badge}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-neutral-700 text-neutral-200 font-bold text-xs flex items-center gap-1">
                      <Users className="w-3 h-3 text-[#FFD700]" />
                      {combo.serves}
                    </span>
                  </div>

                  {/* Popular for tag */}
                  <div className="absolute bottom-3 right-4 px-3 py-1 rounded-full bg-neutral-950/90 border border-neutral-800 text-[11px] font-bold text-[#FFD700]">
                    {combo.popularFor}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black font-display text-white group-hover:text-[#FF5500] transition-colors leading-tight">
                      {combo.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-[#FFD700] uppercase tracking-wide mt-1">
                      {combo.subtitle}
                    </p>

                    <p className="text-sm text-neutral-300 leading-relaxed mt-3 font-normal">
                      {combo.description}
                    </p>

                    {/* Items Checklist */}
                    <div className="mt-4 pt-4 border-t border-neutral-800/80 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {combo.itemsIncluded.map((itemStr, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-neutral-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500] flex-shrink-0" />
                          <span>{itemStr}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & Action Button Footer */}
                  <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-4">
                    {isLoyalty ? (
                      <div>
                        <span className="text-xs text-neutral-400 font-bold block uppercase">
                          Exclusive Benefit
                        </span>
                        <span className="text-xl sm:text-2xl font-black text-emerald-400">
                          FREE FOR ALL REGULARS
                        </span>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl sm:text-3xl font-black font-display text-white">
                            ₹{combo.price}
                          </span>
                          <span className="text-sm text-neutral-500 line-through font-bold">
                            ₹{combo.originalPrice}
                          </span>
                        </div>
                        <span className="text-[11px] font-extrabold text-emerald-400 block">
                          Instant {combo.discountPercentage}% Savings
                        </span>
                      </div>
                    )}

                    <button
                      onClick={() => handleAdd(combo)}
                      className={`px-6 py-3.5 rounded-full text-xs sm:text-sm font-black tracking-wider uppercase flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/40 scale-105'
                          : 'bg-gradient-to-r from-[#FF5500] via-[#FF3B00] to-[#E52020] text-white shadow-xl shadow-[#FF5500]/30 hover:shadow-[#FF5500]/60 hover:scale-105'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>ADDED TO ORDER!</span>
                        </>
                      ) : isLoyalty ? (
                        <>
                          <Sparkles className="w-4 h-4 text-[#FFD700]" />
                          <span>JOIN BLAST PASS</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 stroke-[3]" />
                          <span>CLAIM COMBO DEAL</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
