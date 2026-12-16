import React, { useState } from 'react';
import {
  X,
  Star,
  MapPin,
  Clock,
  Heart,
  Users,
  Calendar,
  CheckCircle2,
  Minus,
  Plus
} from 'lucide-react';

export default function TourDetailSheet({
  tour,
  onClose,
  isSaved,
  onToggleSave,
  onBookTour,
  formatPrice
}) {
  const [guests, setGuests] = useState(2);
  const [travelDate, setTravelDate] = useState('2027-02-14');

  if (!tour) return null;

  const totalUSD = tour.priceUSD * guests;

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    onBookTour({
      bookingId: `TRP-${Math.floor(100000 + Math.random() * 900000)}`,
      tour,
      guests,
      date: travelDate,
      totalUSD,
      bookedAt: new Date().toLocaleDateString()
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-obsidian-950/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-t-[24px] bg-bg-canvas border-t border-border-subtle shadow-2xl"
      >
        {/* Hero Image Header */}
        <div className="relative h-56 w-full bg-bg-surface-subtle">
          <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/70 via-transparent to-transparent" />

          <button
            onClick={onClose}
            aria-label="Close details"
            className="absolute top-4 left-4 w-9 h-9 rounded-pill bg-bg-canvas/85 backdrop-blur-xs flex items-center justify-center text-text-heading cursor-pointer"
          >
            <X size={18} />
          </button>

          <button
            onClick={() => onToggleSave(tour.id)}
            aria-label="Toggle save"
            className="absolute top-4 right-4 w-9 h-9 rounded-pill bg-bg-canvas/85 backdrop-blur-xs flex items-center justify-center cursor-pointer"
          >
            <Heart
              size={16}
              className={isSaved ? 'fill-rose-500 text-rose-500' : 'text-text-heading'}
            />
          </button>

          <span className="absolute bottom-3 left-5 px-3 py-1 rounded-pill bg-brand-primary text-white text-[10px] font-bold">
            {tour.tag}
          </span>
        </div>

        {/* Content Body */}
        <div className="px-screen-pad py-5 space-y-5">
          {/* Title & Meta */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1 text-text-body">
                <MapPin size={13} className="text-brand-primary" />
                {tour.location}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-status-rating">
                <Star size={13} className="fill-status-rating" />
                {tour.rating.toFixed(1)} ({tour.reviews} reviews)
              </span>
            </div>

            <h2 className="font-heading text-xl font-extrabold text-text-heading leading-tight">
              {tour.title}
            </h2>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-md bg-bg-surface-card border border-border-subtle flex items-center gap-2.5">
              <Clock size={16} className="text-brand-primary shrink-0" />
              <div>
                <p className="text-[10px] text-text-body">Duration</p>
                <p className="text-xs font-bold text-text-heading">{tour.duration}</p>
              </div>
            </div>

            <div className="p-3 rounded-md bg-bg-surface-card border border-border-subtle flex items-center gap-2.5">
              <Users size={16} className="text-brand-primary shrink-0" />
              <div>
                <p className="text-[10px] text-text-body">Group Size</p>
                <p className="text-xs font-bold text-text-heading">Max 12 Guests</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-text-heading">
              Experience Overview
            </h3>
            <p className="text-xs leading-relaxed text-text-body">{tour.description}</p>
          </div>

          {/* Highlights */}
          {tour.highlights && (
            <div className="space-y-2">
              <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-text-heading">
                Included Highlights
              </h3>
              <ul className="space-y-1.5">
                {tour.highlights.map((point, index) => (
                  <li key={index} className="flex items-center gap-2 text-xs text-text-body">
                    <CheckCircle2 size={14} className="text-brand-primary shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Booking Form Controls */}
          <form
            onSubmit={handleConfirmBooking}
            className="p-4 rounded-md bg-bg-surface-card border border-border-subtle space-y-4"
          >
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-semibold text-text-heading">
                <Calendar size={14} className="text-brand-primary" />
                <span>Departure Date</span>
              </label>
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                required
                className="px-3 py-1.5 rounded-pill bg-bg-surface-subtle border border-border-subtle text-xs font-semibold text-text-heading outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
              <span className="flex items-center gap-2 text-xs font-semibold text-text-heading">
                <Users size={14} className="text-brand-primary" />
                <span>Guests</span>
              </span>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="w-7 h-7 rounded-pill bg-bg-surface-subtle border border-border-subtle flex items-center justify-center text-text-heading cursor-pointer"
                >
                  <Minus size={13} />
                </button>
                <span className="text-xs font-bold text-text-heading w-4 text-center">{guests}</span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(12, g + 1))}
                  className="w-7 h-7 rounded-pill bg-bg-surface-subtle border border-border-subtle flex items-center justify-center text-text-heading cursor-pointer"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-border-subtle flex items-center justify-between">
              <div>
                <p className="text-[10px] text-text-body">Total Estimate</p>
                <p className="font-heading text-lg font-extrabold text-text-heading">
                  {formatPrice(totalUSD)}
                </p>
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-white font-heading text-xs font-bold transition-colors cursor-pointer shadow-xs"
              >
                Reserve Now
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
