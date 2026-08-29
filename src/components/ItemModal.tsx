import React, { useState } from 'react';
import { MenuItem, SpiceLevel } from '../types';
import { X, Plus, Minus, Flame, Sparkles, Check, ShoppingBag } from 'lucide-react';

interface ItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, selectedOptions?: string[], spiceLevel?: SpiceLevel) => void;
}

export const ItemModal: React.FC<ItemModalProps> = ({ item, onClose, onAddToCart }) => {
  if (!item) return null;

  const [quantity, setQuantity] = useState<number>(1);
  const [selectedSpice, setSelectedSpice] = useState<SpiceLevel>(item.spiceLevel || 'spicy');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleOptionToggle = (optionLabel: string) => {
    if (selectedOptions.includes(optionLabel)) {
      setSelectedOptions(selectedOptions.filter((o) => o !== optionLabel));
    } else {
      setSelectedOptions([...selectedOptions, optionLabel]);
    }
  };

  const handleAdd = () => {
    onAddToCart(item, quantity, selectedOptions, selectedSpice);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-xl w-full bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl my-8 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 border border-neutral-700 text-white hover:bg-[#FF5500] transition flex items-center justify-center"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero image in modal */}
        <div className="relative aspect-[16/9] overflow-hidden bg-neutral-950">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-black/40" />

          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#FF5500] text-white font-black text-xs uppercase tracking-wider">
                {item.categoryLabel}
              </span>
              {item.isVeg && (
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/90 text-white font-black text-xs">
                  Veg
                </span>
              )}
            </div>
            <span className="text-2xl font-black font-display text-[#FFD700]">
              ₹{item.price}
            </span>
          </div>
        </div>

        {/* Details & Customizations */}
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-2xl font-black font-display text-white">{item.name}</h3>
            <p className="text-sm text-neutral-300 mt-2 leading-relaxed font-medium">
              {item.description}
            </p>
            {item.portionSize && (
              <div className="mt-2 text-xs font-semibold text-[#FFD700]">
                📦 Portion: {item.portionSize}
              </div>
            )}
          </div>

          {/* Spice Level Selector */}
          <div className="space-y-2 pt-2 border-t border-neutral-800">
            <span className="text-xs font-black uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#FF5500]" />
              Select Spice Hit
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['mild', 'spicy', 'extra-blast'] as SpiceLevel[]).map((spice) => {
                const isSelected = selectedSpice === spice;
                const labels = {
                  mild: 'Classic Mild',
                  spicy: 'Hot & Fiery 🔥',
                  'extra-blast': 'Nashville Blast 💥',
                };
                return (
                  <button
                    key={spice}
                    type="button"
                    onClick={() => setSelectedSpice(spice)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition flex flex-col items-center justify-center gap-0.5 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#FF5500] to-[#E52020] text-white shadow-md'
                        : 'bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span>{labels[spice]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Customization Options / Add-on Dips */}
          {item.customizationOptions && item.customizationOptions.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-neutral-800">
              {item.customizationOptions.map((optGroup, idx) => (
                <div key={idx} className="space-y-2">
                  <span className="text-xs font-black uppercase tracking-wider text-neutral-400">
                    {optGroup.name}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {optGroup.choices.map((choice, cIdx) => {
                      const isChecked = selectedOptions.includes(choice.label);
                      return (
                        <button
                          key={cIdx}
                          type="button"
                          onClick={() => handleOptionToggle(choice.label)}
                          className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between transition ${
                            isChecked
                              ? 'bg-neutral-800 border-[#FF5500] text-white'
                              : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-neutral-700'
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <span className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[10px] ${isChecked ? 'bg-[#FF5500] text-white' : 'border border-neutral-700'}`}>
                              {isChecked && '✓'}
                            </span>
                            <span>{choice.label}</span>
                          </span>
                          {choice.price > 0 && (
                            <span className="text-[#FFD700]">+₹{choice.price}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Bottom Quantity & Add to Cart Button */}
          <div className="pt-4 border-t border-neutral-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 bg-neutral-950 border border-neutral-800 px-3 py-2 rounded-full">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-6 h-6 text-neutral-400 hover:text-white flex items-center justify-center"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-black text-white px-2">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-6 h-6 text-[#FF5500] hover:text-white flex items-center justify-center"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex-1 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#FF5500] via-[#FF3B00] to-[#E52020] text-white text-xs sm:text-sm font-black tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl shadow-[#FF5500]/30 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>ADD TO ORDER · ₹{item.price * quantity}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
