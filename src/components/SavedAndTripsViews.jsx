import React from 'react';
import {
  Heart,
  MapPin,
  Star,
  Calendar,
  Users,
  Trash2,
  Compass,
  CheckCircle2,
  Globe,
  Moon,
  Sun,
  Award
} from 'lucide-react';

export function SavedView({
  savedDestinations,
  onToggleSave,
  onSelectTour,
  onExploreRedirect,
  formatPrice
}) {
  return (
    <div className="px-screen-pad py-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-base font-extrabold text-text-heading">
          Saved Wishlist ({savedDestinations.length})
        </h2>
      </div>

      {savedDestinations.length === 0 ? (
        <div className="p-8 rounded-md bg-bg-surface-card border border-border-subtle text-center space-y-3">
          <div className="w-11 h-11 rounded-pill bg-bg-surface-subtle mx-auto flex items-center justify-center text-brand-primary">
            <Heart size={20} />
          </div>
          <div className="space-y-1">
            <p className="font-heading text-sm font-bold text-text-heading">No saved trips yet</p>
            <p className="text-xs text-text-body">
              Tap the heart icon on any tour to bookmark it for later.
            </p>
          </div>
          <button
            onClick={onExploreRedirect}
            className="px-5 py-2 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Browse Destinations
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-card-gap">
          {savedDestinations.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectTour(item)}
              className="flex gap-3 p-3 rounded-md bg-bg-surface-card border border-border-subtle shadow-2xs cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-24 h-24 rounded-md object-cover shrink-0 bg-bg-surface-subtle"
              />
              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] text-text-body truncate">
                      <MapPin size={11} className="text-brand-primary shrink-0" />
                      {item.location}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSave(item.id);
                      }}
                      aria-label="Remove from saved"
                      className="text-rose-500 cursor-pointer shrink-0"
                    >
                      <Heart size={15} className="fill-rose-500" />
                    </button>
                  </div>
                  <h3 className="font-heading text-sm font-bold text-text-heading truncate mt-0.5">
                    {item.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-status-rating">
                    <Star size={11} className="fill-status-rating" />
                    {item.rating.toFixed(1)}
                  </span>
                  <span className="font-heading text-xs font-extrabold text-text-heading">
                    {formatPrice(item.priceUSD)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function TripsView({ bookings, onCancelBooking, onExploreRedirect, formatPrice }) {
  return (
    <div className="px-screen-pad py-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-base font-extrabold text-text-heading">
          Confirmed Trips ({bookings.length})
        </h2>
      </div>

      {bookings.length === 0 ? (
        <div className="p-8 rounded-md bg-bg-surface-card border border-border-subtle text-center space-y-3">
          <div className="w-11 h-11 rounded-pill bg-bg-surface-subtle mx-auto flex items-center justify-center text-brand-primary">
            <Compass size={20} />
          </div>
          <div className="space-y-1">
            <p className="font-heading text-sm font-bold text-text-heading">No upcoming trips</p>
            <p className="text-xs text-text-body">
              Your confirmed itineraries and e-tickets will appear here.
            </p>
          </div>
          <button
            onClick={onExploreRedirect}
            className="px-5 py-2 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Plan a Trip
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-card-gap">
          {bookings.map((booking) => (
            <div
              key={booking.bookingId}
              className="p-4 rounded-md bg-bg-surface-card border border-border-subtle space-y-3 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-pill bg-bg-surface-subtle text-[10px] font-bold text-brand-primary">
                  <CheckCircle2 size={12} />
                  Confirmed • {booking.bookingId}
                </span>
                <button
                  onClick={() => onCancelBooking(booking.bookingId)}
                  aria-label="Cancel booking"
                  className="text-text-body hover:text-rose-500 transition-colors cursor-pointer"
                >
                  <Trash2 size={15} />
                </button>
              </div>

              <div className="flex gap-3 items-center">
                <img
                  src={booking.tour.image}
                  alt={booking.tour.title}
                  className="w-16 h-16 rounded-md object-cover shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-bold text-text-heading truncate">
                    {booking.tour.title}
                  </h3>
                  <p className="text-xs text-text-body flex items-center gap-1 mt-0.5">
                    <MapPin size={11} className="text-brand-primary" />
                    {booking.tour.location}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 text-text-body">
                  <span className="inline-flex items-center gap-1">
                    <Calendar size={12} className="text-brand-primary" />
                    {booking.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users size={12} className="text-brand-primary" />
                    {booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}
                  </span>
                </div>
                <span className="font-heading text-sm font-extrabold text-text-heading">
                  {formatPrice(booking.totalUSD)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProfileView({
  savedCount,
  bookingsCount,
  currency,
  onToggleCurrency,
  darkMode,
  onToggleTheme
}) {
  return (
    <div className="px-screen-pad py-4 space-y-5">
      {/* Traveler Card */}
      <div className="p-5 rounded-md bg-bg-surface-card border border-border-subtle flex items-center gap-4">
        <div className="w-14 h-14 rounded-pill bg-brand-primary text-white font-heading text-lg font-extrabold flex items-center justify-center shrink-0">
          EJ
        </div>
        <div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-brand-primary">
            <Award size={12} />
            Explorer Tier
          </span>
          <h2 className="font-heading text-base font-extrabold text-text-heading">Ernest Jere</h2>
          <p className="text-xs text-text-body">Johannesburg, South Africa</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-card-gap">
        <div className="p-4 rounded-md bg-bg-surface-card border border-border-subtle text-center">
          <p className="font-heading text-xl font-extrabold text-text-heading">{bookingsCount}</p>
          <p className="text-xs text-text-body">Booked Trips</p>
        </div>
        <div className="p-4 rounded-md bg-bg-surface-card border border-border-subtle text-center">
          <p className="font-heading text-xl font-extrabold text-text-heading">{savedCount}</p>
          <p className="text-xs text-text-body">Saved Places</p>
        </div>
      </div>

      {/* Preferences */}
      <div className="rounded-md bg-bg-surface-card border border-border-subtle divide-y divide-border-subtle">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Globe size={16} className="text-brand-primary" />
            <div>
              <p className="text-xs font-bold text-text-heading">Display Currency</p>
              <p className="text-[11px] text-text-body">Switch between ZAR and USD</p>
            </div>
          </div>
          <button
            onClick={onToggleCurrency}
            className="px-3.5 py-1.5 rounded-pill bg-bg-surface-subtle border border-border-subtle text-xs font-bold text-text-heading cursor-pointer"
          >
            {currency}
          </button>
        </div>

        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {darkMode ? (
              <Sun size={16} className="text-brand-primary" />
            ) : (
              <Moon size={16} className="text-brand-primary" />
            )}
            <div>
              <p className="text-xs font-bold text-text-heading">Appearance Mode</p>
              <p className="text-[11px] text-text-body">
                {darkMode ? 'Obsidian Dark' : 'Slate Light'}
              </p>
            </div>
          </div>
          <button
            onClick={onToggleTheme}
            className="px-3.5 py-1.5 rounded-pill bg-bg-surface-subtle border border-border-subtle text-xs font-bold text-text-heading cursor-pointer"
          >
            {darkMode ? 'Dark' : 'Light'}
          </button>
        </div>
      </div>
    </div>
  );
}
