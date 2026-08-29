import React, { useState, useEffect } from 'react';
import { MenuItem, ComboDeal, CartItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutIntro } from './components/AboutIntro';
import { SignatureMenu } from './components/SignatureMenu';
import { BlastBanner } from './components/BlastBanner';
import { WhyTheBlast } from './components/WhyTheBlast';
import { Reviews } from './components/Reviews';
import { FoodGallery } from './components/FoodGallery';
import { SpecialOffers } from './components/SpecialOffers';
import { LocationSection } from './components/LocationSection';
import { OrderCTA } from './components/OrderCTA';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ItemModal } from './components/ItemModal';
import { ShoppingBag, Flame, Phone } from 'lucide-react';
import { STORE_INFO } from './data/restaurantData';

export default function App() {
  // Cart state with local storage hydration
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('blast_cafe_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedModalItem, setSelectedModalItem] = useState<MenuItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Save cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('blast_cafe_cart', JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  // Section observer to highlight active navbar links
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'menu', 'about', 'reviews', 'gallery', 'deals', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Add standard menu item
  const handleAddToCart = (
    item: MenuItem,
    quantity: number = 1,
    selectedOptions?: string[],
    spiceLevel?: any
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (ci) =>
          ci.menuItemId === item.id &&
          ci.spiceLevel === (spiceLevel || item.spiceLevel) &&
          JSON.stringify(ci.selectedOptions || []) === JSON.stringify(selectedOptions || [])
      );

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += quantity;
        return next;
      }

      const newItem: CartItem = {
        id: `${item.id}-${Date.now()}`,
        menuItemId: item.id,
        name: item.name,
        price: item.price,
        quantity,
        image: item.image,
        spiceLevel: spiceLevel || item.spiceLevel,
        selectedOptions: selectedOptions || [],
      };

      return [...prev, newItem];
    });
  };

  // Add Combo deal
  const handleAddCombo = (combo: ComboDeal) => {
    if (combo.price === 0) {
      // Loyalty pass
      setIsCartOpen(true);
      return;
    }

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.menuItemId === combo.id);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += 1;
        return next;
      }

      const newItem: CartItem = {
        id: `${combo.id}-${Date.now()}`,
        menuItemId: combo.id,
        name: combo.title,
        price: combo.price,
        quantity: 1,
        image: combo.image,
        selectedOptions: ['Combo Special Deal'],
      };

      return [...prev, newItem];
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#080808] text-white selection:bg-[#FF5500] selection:text-white relative">
      {/* Top sticky navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        activeSection={activeSection}
      />

      {/* 1. Hero Section */}
      <Hero
        onOrderNow={() => setIsCartOpen(true)}
        onExploreMenu={() => scrollToSection('menu')}
        onSelectCategory={() => scrollToSection('menu')}
      />

      {/* 2. "The Blast" Introduction */}
      <AboutIntro onExploreMenu={() => scrollToSection('menu')} />

      {/* 3. Signature Menu Section */}
      <SignatureMenu
        onAddToCart={handleAddToCart}
        onOpenItemModal={(item) => setSelectedModalItem(item)}
      />

      {/* 4. Full-width Signature "Blast" Banner */}
      <BlastBanner onOrderNow={() => setIsCartOpen(true)} />

      {/* 5. Why People Love Blast Cafe */}
      <WhyTheBlast />

      {/* 6. Special Offers & Combos */}
      <SpecialOffers onAddCombo={handleAddCombo} />

      {/* 7. Customer Reviews & 4.9 Rating */}
      <Reviews />

      {/* 8. Food Gallery */}
      <FoodGallery />

      {/* 9. Location & Contact Section */}
      <LocationSection />

      {/* 10. Order CTA */}
      <OrderCTA
        onOrderOnline={() => setIsCartOpen(true)}
        onVisitUs={() => scrollToSection('contact')}
      />

      {/* 11. Footer */}
      <Footer />

      {/* Interactive Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Quick View Item Customization Modal */}
      <ItemModal
        item={selectedModalItem}
        onClose={() => setSelectedModalItem(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Floating Bottom Quick Action for Mobile */}
      {totalCartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-5 left-4 right-4 z-30 sm:hidden animate-in slide-in-from-bottom duration-300">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#FF5500] via-[#FF3B00] to-[#E52020] text-white font-extrabold text-sm uppercase tracking-wide flex items-center justify-between shadow-2xl shadow-[#FF5500]/50"
          >
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-black/40 flex items-center justify-center text-xs">
                {totalCartCount}
              </span>
              <span>View Your Bag</span>
            </div>
            <div className="flex items-center gap-1 font-black">
              <span>₹{cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0)}</span>
              <Flame className="w-4 h-4 fill-current text-[#FFD700]" />
            </div>
          </button>
        </div>
      )}
    </div>
  );
}
