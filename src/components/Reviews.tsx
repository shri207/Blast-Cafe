import React, { useState } from 'react';
import { Star, Sparkles, Heart, Quote, CheckCircle2, MessageSquare } from 'lucide-react';
import { REVIEWS, STORE_INFO } from '../data/restaurantData';

export const Reviews: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'fries' | 'burgers' | 'service'>('all');

  const filteredReviews = REVIEWS.filter((r) => {
    if (filter === 'fries') return r.favoriteDish.toLowerCase().includes('fries');
    if (filter === 'burgers') return r.favoriteDish.toLowerCase().includes('burger') || r.favoriteDish.toLowerCase().includes('shake');
    if (filter === 'service') return r.comment.toLowerCase().includes('staff') || r.comment.toLowerCase().includes('service');
    return true;
  });

  return (
    <section id="reviews" className="relative py-24 bg-[#080808] border-t border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header & Rating Hero Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-black uppercase tracking-wider text-[#FF5500]">
              <Heart className="w-3.5 h-3.5 fill-current text-[#E52020]" />
              <span>Real Customer Feedback</span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-black font-impact tracking-tight uppercase text-white leading-none">
              THEY’RE LOVING <br />
              <span className="text-gradient-fire">THE BLAST ❤️🔥</span>
            </h2>

            <p className="text-neutral-400 text-base sm:text-lg font-medium">
              Over 234+ verified Google reviewers have fallen in love with our Nashville loaded fries, crispy fried chicken, and cozy Royapettah hangout atmosphere.
            </p>

            {/* Review filters */}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  filter === 'all'
                    ? 'bg-[#FF5500] text-white'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                All Reviews ({REVIEWS.length})
              </button>
              <button
                onClick={() => setFilter('fries')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  filter === 'fries'
                    ? 'bg-[#FF5500] text-white'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                🍟 Loaded Fries Fans
              </button>
              <button
                onClick={() => setFilter('burgers')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  filter === 'burgers'
                    ? 'bg-[#FF5500] text-white'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                🍔 Burgers & Shakes
              </button>
              <button
                onClick={() => setFilter('service')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  filter === 'service'
                    ? 'bg-[#FF5500] text-white'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white'
                }`}
              >
                ⚡ Fast Service
              </button>
            </div>
          </div>

          {/* Rating Summary Box */}
          <div className="lg:col-span-5 bg-gradient-to-br from-neutral-900 to-neutral-950 p-6 sm:p-8 rounded-3xl border border-neutral-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#FF5500]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between gap-4 pb-6 border-b border-neutral-800">
              <div>
                <div className="text-5xl sm:text-6xl font-black font-impact text-white tracking-tight flex items-center gap-2">
                  <span>{STORE_INFO.rating}</span>
                  <span className="text-2xl text-neutral-500 font-bold">/ 5.0</span>
                </div>
                <div className="flex items-center gap-1 mt-2 text-[#FFD700]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-extrabold text-white">{STORE_INFO.totalReviews}+</div>
                <div className="text-xs text-neutral-400 font-bold uppercase tracking-wider">Google Reviews</div>
                <div className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 98% Recommend
                </div>
              </div>
            </div>

            {/* Score Breakdowns */}
            <div className="mt-5 space-y-2 text-xs">
              <div className="flex items-center justify-between text-neutral-300 font-bold">
                <span>Taste & Crispiness</span>
                <span className="text-[#FFD700]">4.9 ★★★★★</span>
              </div>
              <div className="flex items-center justify-between text-neutral-300 font-bold">
                <span>Value for Money (₹200–400)</span>
                <span className="text-[#FFD700]">4.9 ★★★★★</span>
              </div>
              <div className="flex items-center justify-between text-neutral-300 font-bold">
                <span>Ambiance & Hospitality</span>
                <span className="text-[#FFD700]">4.8 ★★★★★</span>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Cards Matrix (Horizontally scrollable on mobile, grid on desktop) */}
        <div className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="min-w-[300px] sm:min-w-[340px] lg:min-w-0 snap-start flex-1 p-6 sm:p-7 rounded-3xl bg-neutral-900/85 border border-neutral-800/90 hover:border-[#FF5500]/70 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-xl hover:-translate-y-1"
            >
              <div>
                {/* Header with Star Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#FFD700]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-[#FFD700]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-neutral-700" />
                </div>

                {/* Review text */}
                <p className="text-neutral-200 text-sm sm:text-base font-medium leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Author and Favorite Dish Tag */}
              <div className="pt-4 border-t border-neutral-800/80">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${review.avatarBg} text-white font-black text-sm flex items-center justify-center shadow-md flex-shrink-0`}
                  >
                    {review.author.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-extrabold text-white truncate flex items-center gap-1.5">
                      <span>{review.author}</span>
                      {review.isVerifiedGoogle && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" title="Verified Google Review" />
                      )}
                    </h4>
                    <span className="text-[11px] text-neutral-400 block truncate">
                      {review.location} · {review.date}
                    </span>
                  </div>
                </div>

                <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/60 border border-neutral-800 text-[11px] font-bold text-[#FFD700]">
                  <span>Ordered:</span>
                  <span className="text-white font-medium">{review.favoriteDish}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
