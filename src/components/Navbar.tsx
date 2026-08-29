import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { ShoppingBag, Menu as MenuIcon, X, Phone, Flame, Clock } from 'lucide-react';
import { STORE_INFO } from '../data/restaurantData';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  activeSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#222222] py-2.5 shadow-2xl'
            : 'bg-gradient-to-b from-black/90 via-black/40 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Blast Cafe Home"
          >
            <Logo size="sm" showTextLabel={true} animated={scrolled} />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-[#121212]/80 backdrop-blur-sm border border-neutral-800/80 px-4 py-1.5 rounded-full">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-semibold tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FF5500] to-[#E52020] text-white shadow-md shadow-[#ff5500]/30'
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-800/70'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Call Store quick action */}
            <a
              href={`tel:${STORE_INFO.phone}`}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-semibold text-neutral-300 hover:text-white hover:border-neutral-700 transition"
              title="Call Royapettah Cafe"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFD700]" />
              <span>{STORE_INFO.phoneDisplay}</span>
            </a>

            {/* Cart Trigger Button */}
            <button
              onClick={onOpenCart}
              id="navbar-cart-button"
              className="relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-neutral-900/90 border border-neutral-700/80 text-white hover:border-[#FF5500] transition group focus:outline-none"
              aria-label="View Order Bag"
            >
              <ShoppingBag className="w-4 h-4 text-[#FF5500] group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Bag</span>
              {cartCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1 text-[11px] font-black bg-[#FF5500] text-white rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* ORDER ONLINE Primary CTA */}
            <button
              onClick={onOpenCart}
              id="navbar-order-online-btn"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-[#FF5500] via-[#FF3B00] to-[#E52020] text-white text-xs lg:text-sm font-extrabold tracking-wide uppercase shadow-lg shadow-[#FF5500]/25 hover:shadow-[#FF5500]/50 hover:scale-[1.03] active:scale-[0.98] transition duration-200 cursor-pointer"
            >
              <Flame className="w-4 h-4 fill-current text-[#FFD700]" />
              <span>ORDER ONLINE</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-neutral-800 px-6 py-5 space-y-4 animate-in slide-in-from-top duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <div className="flex items-center gap-2 text-xs text-neutral-400">
                <Clock className="w-3.5 h-3.5 text-[#FFD700]" />
                <span>Open 11:30 AM – 10:30 PM</span>
              </div>
              <span className="text-xs font-bold text-[#FF5500]">Royapettah, Chennai</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-4 py-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-sm font-bold text-neutral-200 hover:text-white hover:border-[#FF5500] transition text-center"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FF5500] to-[#E52020] text-white text-sm font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#FF5500]/30"
            >
              <Flame className="w-4 h-4 fill-current text-[#FFD700]" />
              <span>ORDER ONLINE NOW 🍗</span>
            </button>
          </div>
        )}
      </header>
    </>
  );
};
