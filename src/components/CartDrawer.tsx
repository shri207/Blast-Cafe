import React, { useState } from 'react';
import { CartItem } from '../types';
import { STORE_INFO } from '../data/restaurantData';
import { X, Trash2, Plus, Minus, Flame, ShoppingBag, ArrowRight, MessageCircle, CheckCircle2, Clock, MapPin, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<'takeaway' | 'dinein'>('takeaway');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [orderSuccess, setOrderSuccess] = useState<boolean>(false);
  const [orderToken, setOrderToken] = useState<string>('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxesAndFees = Math.round(subtotal * 0.05); // 5% GST
  const grandTotal = subtotal + taxesAndFees;

  const handlePlaceOrder = (method: 'whatsapp' | 'instant') => {
    const token = 'BLAST-' + Math.floor(1000 + Math.random() * 9000);
    setOrderToken(token);

    if (method === 'whatsapp') {
      let message = `🍗 *NEW BLAST CAFE ORDER* [Token: ${token}]\n`;
      message += `----------------------------\n`;
      message += `👤 *Customer:* ${customerName || 'Royapettah Foodie'}\n`;
      message += `📞 *Phone:* ${customerPhone || 'Not provided'}\n`;
      message += `📍 *Order Type:* ${orderType.toUpperCase()}\n`;
      message += `----------------------------\n`;
      message += `🛒 *ITEMS ORDERED:*\n`;
      items.forEach((item, idx) => {
        message += `${idx + 1}. ${item.name} x${item.quantity} = ₹${item.price * item.quantity}\n`;
        if (item.spiceLevel) message += `   • Spice: ${item.spiceLevel.toUpperCase()}\n`;
        if (item.selectedOptions && item.selectedOptions.length > 0) {
          message += `   • Options: ${item.selectedOptions.join(', ')}\n`;
        }
      });
      message += `----------------------------\n`;
      message += `💰 *Subtotal:* ₹${subtotal}\n`;
      message += `🧾 *GST (5%):* ₹${taxesAndFees}\n`;
      message += `🔥 *TOTAL AMOUNT:* ₹${grandTotal}\n`;
      if (orderNotes) {
        message += `📝 *Notes:* ${orderNotes}\n`;
      }
      message += `----------------------------\n`;
      message += `📍 Store: Blast Cafe, Old VM St, Royapettah, Chennai`;

      const encoded = encodeURIComponent(message);
      window.open(`https://wa.me/${STORE_INFO.whatsapp}?text=${encoded}`, '_blank');
    }

    // Trigger confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF5500', '#FFD700', '#E52020', '#FFFFFF'],
      });
    } catch {
      // ignore
    }

    setOrderSuccess(true);
  };

  const handleResetAndClose = () => {
    setOrderSuccess(false);
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0d0d0d] border-l border-neutral-800 flex flex-col justify-between shadow-2xl text-white">
          
          {/* Header */}
          <div className="p-5 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#FF5500] flex items-center justify-center text-white">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white font-display">YOUR CRAVINGS BAG</h3>
                <span className="text-[11px] text-neutral-400 font-semibold block">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} items in bag
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 flex items-center justify-center transition"
              aria-label="Close Bag"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {orderSuccess ? (
            /* Order Success View */
            <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-5 animate-in zoom-in-95 duration-200">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#FF5500] to-[#FFD700] p-1 shadow-2xl shadow-[#FF5500]/40 animate-pulse-flame">
                <div className="w-full h-full bg-neutral-950 rounded-full flex items-center justify-center text-[#FFD700]">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
              </div>

              <div>
                <span className="px-3.5 py-1 rounded-full bg-[#FF5500]/20 text-[#FF5500] border border-[#FF5500]/40 text-xs font-black uppercase">
                  Order Confirmed
                </span>
                <h3 className="text-2xl font-black font-impact uppercase text-white mt-2">
                  THE BLAST IS ON ITS WAY!
                </h3>
                <p className="text-xs text-neutral-300 max-w-xs mx-auto mt-1 font-medium">
                  We’ve received your cravings! The fryers are hot on Old VM Street, Royapettah.
                </p>
              </div>

              {/* Order Token Box */}
              <div className="w-full p-4 rounded-2xl bg-neutral-900 border border-neutral-800 text-center space-y-1">
                <span className="text-[11px] font-bold text-neutral-400 uppercase">Your Pickup Token</span>
                <div className="text-2xl font-black text-[#FFD700] tracking-widest">{orderToken}</div>
                <span className="text-[10px] text-neutral-400">Show this at the Royapettah counter</span>
              </div>

              <div className="text-xs text-neutral-400 space-y-1">
                <div className="flex items-center justify-center gap-1 text-[#FF5500] font-bold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Estimated Ready Time: 12–15 Mins</span>
                </div>
                <div>📍 Blast Cafe, No. 157, Old VM St, Royapettah</div>
              </div>

              <button
                onClick={handleResetAndClose}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#FF5500] to-[#E52020] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#FF5500]/30"
              >
                Done / Start New Order
              </button>
            </div>
          ) : items.length === 0 ? (
            /* Empty Cart View */
            <div className="p-8 flex-1 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-600">
                <Flame className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-extrabold text-white">Your bag is empty</h3>
              <p className="text-xs text-neutral-400 max-w-xs font-medium">
                Add some crispy fried chicken, Nashville loaded fries, or a Lotus Biscoff shake to get blasted!
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#FF5500] text-white text-xs font-black uppercase tracking-wider shadow-md hover:bg-[#FF6B00] transition"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            /* Items List & Checkout View */
            <>
              <div className="flex-1 overflow-y-auto p-5 space-y-4 divide-y divide-neutral-900">
                
                {/* Order Type Toggle */}
                <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-neutral-950 border border-neutral-800">
                  <button
                    onClick={() => setOrderType('takeaway')}
                    className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      orderType === 'takeaway'
                        ? 'bg-[#FF5500] text-white shadow-md'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span>🥡 Takeaway Pickup</span>
                  </button>
                  <button
                    onClick={() => setOrderType('dinein')}
                    className={`py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                      orderType === 'dinein'
                        ? 'bg-[#FF5500] text-white shadow-md'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span>🍽️ Dine-in Table</span>
                  </button>
                </div>

                {/* Items List */}
                <div className="space-y-3 pt-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-2xl bg-neutral-900/80 border border-neutral-800/80 flex items-start gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-xl object-cover flex-shrink-0 bg-neutral-950"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-extrabold text-white leading-tight">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-neutral-500 hover:text-red-400 p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {item.spiceLevel && (
                          <span className="text-[10px] text-[#FF5500] font-bold block uppercase">
                            Spice: {item.spiceLevel}
                          </span>
                        )}

                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-black text-[#FFD700]">
                            ₹{item.price * item.quantity}
                          </span>

                          <div className="flex items-center gap-2 bg-neutral-950 border border-neutral-800 px-2 py-1 rounded-full">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="w-4 h-4 text-neutral-400 hover:text-white flex items-center justify-center"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold text-white px-1">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="w-4 h-4 text-[#FF5500] hover:text-white flex items-center justify-center"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Customer Details Form */}
                <div className="pt-4 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 block">
                    Contact & Special Notes
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF5500]"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF5500]"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Special instructions (e.g. Extra spicy, no onions)..."
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#FF5500]"
                  />
                </div>
              </div>

              {/* Footer Checkout Summary */}
              <div className="p-5 border-t border-neutral-800 bg-neutral-950 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-neutral-400">
                    <span>Subtotal</span>
                    <span className="font-bold text-white">₹{subtotal}</span>
                  </div>
                  <div className="flex items-center justify-between text-neutral-400">
                    <span>Taxes & GST (5%)</span>
                    <span className="font-bold text-white">₹{taxesAndFees}</span>
                  </div>
                  <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between text-sm">
                    <span className="font-black text-white">GRAND TOTAL</span>
                    <span className="font-black text-xl text-[#FFD700]">₹{grandTotal}</span>
                  </div>
                </div>

                {/* Primary Order Action Buttons */}
                <div className="space-y-2 pt-1">
                  <button
                    onClick={() => handlePlaceOrder('whatsapp')}
                    id="cart-whatsapp-order-btn"
                    className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>ORDER VIA WHATSAPP (INSTANT)</span>
                  </button>

                  <button
                    onClick={() => handlePlaceOrder('instant')}
                    id="cart-counter-order-btn"
                    className="w-full py-3 rounded-full bg-neutral-900 border border-neutral-700 hover:border-[#FF5500] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5 text-[#FF5500]" />
                    <span>CONFIRM COUNTER PICKUP (₹{grandTotal})</span>
                  </button>
                </div>

                <div className="text-center text-[10px] text-neutral-500">
                  📍 Royapettah Blast Cafe · Fresh Batch Guarantee
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};
