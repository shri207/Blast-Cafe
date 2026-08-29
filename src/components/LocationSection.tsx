import React from 'react';
import { STORE_INFO } from '../data/restaurantData';
import { MapPin, Phone, Clock, Navigation, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 bg-[#0a0a0a] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-black uppercase tracking-wider text-[#FFD700] mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#FF5500]" />
            <span>Royapettah, Chennai</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black font-impact tracking-tight uppercase text-white mb-4">
            FIND YOUR WAY <span className="text-gradient-fire">TO THE BLAST</span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg font-medium">
            Conveniently located on Old VM Street in Balaji Nagar, Royapettah. Stop by for hot dine-in or grab a quick takeaway box on your way home.
          </p>
        </div>

        {/* Location Card & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Details Card */}
          <div className="lg:col-span-5 bg-neutral-900/95 border-2 border-neutral-800 rounded-3xl p-8 flex flex-col justify-between space-y-6 shadow-2xl">
            <div className="space-y-6">
              {/* Brand title & open badge */}
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-neutral-800">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
                    {STORE_INFO.name}
                  </h3>
                  <p className="text-xs font-bold text-[#FF5500] uppercase tracking-wider mt-0.5">
                    Fried Chicken Takeaway & Fast Food Cafe
                  </p>
                </div>

                <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-black uppercase tracking-wide flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Open Now</span>
                </div>
              </div>

              {/* Address Block */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-center text-[#FF5500] flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Address</h4>
                  <p className="text-sm sm:text-base font-bold text-white leading-snug mt-1">
                    {STORE_INFO.address}, <br />
                    {STORE_INFO.area}, {STORE_INFO.city} - {STORE_INFO.pincode}
                  </p>
                  <span className="text-xs text-neutral-400 block mt-1">
                    (Landmarks: Near Royapettah High Road & Balaji Nagar)
                  </span>
                </div>
              </div>

              {/* Operating Hours Block */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-center text-[#FFD700] flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Opening Hours</h4>
                  <p className="text-sm sm:text-base font-bold text-white mt-1">
                    {STORE_INFO.hours}
                  </p>
                  <span className="text-xs font-black text-[#FFD700] block mt-0.5">
                    Open until 10:30 PM
                  </span>
                </div>
              </div>

              {/* Phone & Contact */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-neutral-950 border border-neutral-800 flex items-center justify-center text-[#E52020] flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Call For Orders</h4>
                  <a
                    href={`tel:${STORE_INFO.phone}`}
                    className="text-base font-black text-white hover:text-[#FF5500] transition block mt-0.5"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                  <span className="text-xs text-neutral-400 block">Direct takeaway & counter pickup inquiries</span>
                </div>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row gap-3">
              <a
                href={STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                id="location-directions-btn"
                className="flex-1 py-3.5 px-5 rounded-full bg-gradient-to-r from-[#FF5500] to-[#E52020] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#FF5500]/30 hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>GET DIRECTIONS</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70" />
              </a>

              <a
                href={`tel:${STORE_INFO.phone}`}
                id="location-call-btn"
                className="flex-1 py-3.5 px-5 rounded-full bg-neutral-950 border border-neutral-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:border-[#FF5500] hover:text-[#FF5500] transition"
              >
                <Phone className="w-4 h-4 text-[#FFD700]" />
                <span>CALL US</span>
              </a>
            </div>
          </div>

          {/* Right Map Canvas & Visual Area */}
          <div className="lg:col-span-7 bg-neutral-900 border-2 border-neutral-800 rounded-3xl overflow-hidden shadow-2xl relative flex flex-col min-h-[380px]">
            {/* Styled Dark Map Embed Placeholder with Interactive Hotspots */}
            <div className="relative w-full h-full min-h-[360px] bg-neutral-950 flex flex-col justify-between p-6">
              
              {/* Map background styling */}
              <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

              {/* Road Grid lines simulating Royapettah layout */}
              <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute top-1/3 left-0 right-0 h-3 bg-neutral-700" />
                <div className="absolute top-2/3 left-0 right-0 h-2 bg-neutral-700" />
                <div className="absolute left-1/2 top-0 bottom-0 w-3 bg-neutral-700" />
                <div className="absolute left-1/4 top-0 bottom-0 w-2 bg-neutral-700" />
              </div>

              {/* Top Map Banner */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="px-3.5 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-neutral-700 text-xs font-bold text-neutral-300">
                  🗺️ Royapettah Map View
                </div>
                <div className="px-3.5 py-1.5 rounded-full bg-[#FF5500]/20 border border-[#FF5500]/40 text-[#FF5500] text-xs font-black">
                  Old VM Street
                </div>
              </div>

              {/* Center Blast Cafe Pin */}
              <div className="relative z-10 self-center text-center space-y-2 transform hover:scale-105 transition-transform duration-300">
                <div className="relative inline-block">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#FF5500] to-[#FFD700] p-1 shadow-2xl shadow-[#FF5500]/50 animate-pulse-flame">
                    <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                      <span className="text-2xl font-black text-white">🍗</span>
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-[#FF5500] rotate-45 mx-auto -mt-1 shadow-md" />
                </div>

                <div className="bg-black/90 backdrop-blur-md border border-[#FF5500] px-4 py-2 rounded-2xl shadow-xl">
                  <div className="text-sm font-black text-white">Blast Cafe</div>
                  <div className="text-[11px] text-neutral-300 font-semibold">Old VM St, Royapettah</div>
                  <div className="text-[10px] text-[#FFD700] font-black">⭐ 4.9 (234+ Reviews)</div>
                </div>
              </div>

              {/* Nearby Landmarks Bar */}
              <div className="relative z-10 bg-black/80 backdrop-blur-md border border-neutral-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-neutral-300">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#FF5500]">📍</span>
                  <span>Near Royapettah High Rd</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#FFD700]">🛍️</span>
                  <span>5 Mins from Express Avenue</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-400">🛵</span>
                  <span>Easy Parking & Quick Pickup</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
