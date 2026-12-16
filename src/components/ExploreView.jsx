import React from 'react';
import { Search, Star, Heart, MapPin, Clock, SlidersHorizontal } from 'lucide-react';
import { TRAVEL_CATEGORIES } from '../data/mobileTravelData';

export default function ExploreView({
  destinations,
  searchQuery,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  savedIds,
  onToggleSave,
  onSelectTour,
  formatPrice
}) {
  return (
    <div className="px-screen-pad py-4 space-y-5">
      {/* Search Bar */}
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-pill bg-bg-surface-card border border-border-subtle shadow-2xs">
        <Search size={16} className="text-brand-primary shrink-0" />
        <input
          type="text"
          placeholder="Search safaris, beaches, cities..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-transparent text-xs text-text-heading placeholder:text-text-body outline-none"
        />
        <SlidersHorizontal size={15} className="text-text-body shrink-0" />
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {TRAVEL_CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-1.5 rounded-pill text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                active
                  ? 'bg-brand-primary text-white border-brand-primary shadow-xs'
                  : 'bg-bg-surface-subtle text-text-body border-border-subtle hover:text-text-heading'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Destination Cards Stack */}
      {destinations.length === 0 ? (
        <div className="p-8 rounded-md bg-bg-surface-card border border-border-subtle text-center space-y-1.5">
          <p className="font-heading text-sm font-bold text-text-heading">No destinations found</p>
          <p className="text-xs text-text-body">Try another keyword or reset to All categories.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-card-gap">
          {destinations.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => onSelectTour(item)}
                className="group rounded-md bg-bg-surface-card border border-border-subtle overflow-hidden shadow-xs cursor-pointer transition-transform active:scale-[0.99]"
              >
                <div className="relative h-44 w-full overflow-hidden bg-bg-surface-subtle">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-pill bg-bg-canvas/85 backdrop-blur-xs text-[10px] font-bold text-text-heading">
                    {item.tag}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(item.id);
                    }}
                    aria-label="Save destination"
                    className="absolute top-3 right-3 w-8 h-8 rounded-pill bg-bg-canvas/85 backdrop-blur-xs flex items-center justify-center cursor-pointer"
                  >
                    <Heart
                      size={15}
                      className={isSaved ? 'fill-rose-500 text-rose-500' : 'text-text-heading'}
                    />
                  </button>
                </div>

                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1 text-text-body">
                      <MapPin size={12} className="text-brand-primary" />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-status-rating">
                      <Star size={12} className="fill-status-rating" />
                      {item.rating.toFixed(1)} ({item.reviews})
                    </span>
                  </div>

                  <h2 className="font-heading text-base font-bold text-text-heading leading-snug">
                    {item.title}
                  </h2>

                  <div className="pt-2 border-t border-border-subtle flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[11px] text-text-body">
                      <Clock size={12} className="text-brand-primary" />
                      {item.duration}
                    </span>
                    <p className="font-heading text-sm font-extrabold text-text-heading">
                      {formatPrice(item.priceUSD)}{' '}
                      <span className="text-[11px] font-normal text-text-body">/ guest</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
