import React from 'react';
import { MapPin, Sun, Moon } from 'lucide-react';

export default function MobileHeader({ darkMode, onToggleTheme, currency, onToggleCurrency }) {
  return (
    <header className="px-screen-pad pt-5 pb-3 flex items-center justify-between bg-bg-canvas sticky top-0 z-30 border-b border-border-subtle">
      {/* Left: Location & Greeting */}
      <div>
        <div className="flex items-center gap-1 text-[11px] font-semibold text-brand-primary">
          <MapPin size={12} />
          <span>Johannesburg, ZA</span>
        </div>
        <h1 className="font-heading text-lg font-extrabold text-text-heading tracking-tight">
          Explore Next Trip
        </h1>
      </div>

      {/* Right: Currency & Theme Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleCurrency}
          aria-label="Switch currency"
          className="px-3 py-1.5 rounded-pill bg-bg-surface-card border border-border-subtle text-xs font-bold text-text-heading hover:border-brand-primary transition-colors cursor-pointer"
        >
          {currency === 'ZAR' ? 'ZAR' : 'USD'}
        </button>

        <button
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="w-8 h-8 rounded-pill bg-bg-surface-card border border-border-subtle flex items-center justify-center text-text-heading hover:border-brand-primary transition-colors cursor-pointer"
        >
          {darkMode ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>
    </header>
  );
}
