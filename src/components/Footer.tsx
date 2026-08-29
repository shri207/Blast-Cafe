import React from 'react';
import { Logo } from './Logo';
import { STORE_INFO } from '../data/restaurantData';
import { Phone, MapPin, Clock, Heart, Instagram, MessageCircle, Map, Flame } from 'lucide-react';

export const Footer: React.FC = () => {
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Deals', href: '#deals' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black text-white border-t border-neutral-900 pt-16 pb-12 relative overflow-hidden">
      {/* Subtle top ember glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-[#FF5500] to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800/80">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Logo size="md" showTextLabel={true} />
            </div>

            <p className="text-sm sm:text-base font-bold text-neutral-300 max-w-md pt-2">
              Crispy food. Big flavours. Zero boring bites.
            </p>

            <p className="text-xs text-neutral-400 max-w-md leading-relaxed">
              Royapettah’s dedicated fried chicken destination serving freshly prepared hot batches, Nashville style loaded fries, gourmet burgers and artisanal thick shakes.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${STORE_INFO.whatsapp}?text=Hi%20Blast%20Cafe,%20I%20would%20like%20to%20place%20an%20order!`}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-emerald-400 hover:bg-emerald-500 hover:text-white transition"
                title="WhatsApp Blast Cafe"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-pink-400 hover:bg-gradient-to-tr hover:from-orange-500 hover:to-pink-600 hover:text-white transition"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition"
                title="Google Maps"
              >
                <Map className="w-5 h-5" />
              </a>

              <a
                href={`tel:${STORE_INFO.phone}`}
                className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#FF5500] hover:bg-[#FF5500] hover:text-white transition"
                title="Call Blast Cafe"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FF5500]">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-xs sm:text-sm font-semibold text-neutral-400 hover:text-[#FFD700] transition flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-neutral-600" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#FF5500]">
              Royapettah Store
            </h4>

            <div className="space-y-3 text-xs sm:text-sm text-neutral-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF5500] flex-shrink-0 mt-0.5" />
                <span>
                  {STORE_INFO.address}, {STORE_INFO.area}, {STORE_INFO.city} - {STORE_INFO.pincode}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFD700] flex-shrink-0" />
                <a href={`tel:${STORE_INFO.phone}`} className="font-bold text-white hover:text-[#FF5500]">
                  {STORE_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{STORE_INFO.hours}</span>
              </div>

              <div className="mt-4 p-3 rounded-2xl bg-neutral-900/80 border border-neutral-800 text-xs">
                <span className="font-bold text-[#FFD700] block">Takeaway & Dine-in Friendly</span>
                <span className="text-neutral-400">Piping hot packaging that stays crispy on your journey.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400 font-semibold">
          <p>© 2026 Blast Cafe. All Rights Reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Made with fiery passion for</span>
            <span className="text-[#FF5500] font-bold">Royapettah, Chennai</span>
            <Flame className="w-3.5 h-3.5 fill-current text-[#FF5500]" />
          </div>
        </div>
      </div>
    </footer>
  );
};
