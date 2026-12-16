import React, { useState, useEffect, useMemo } from 'react';
import MobileHeader from './components/MobileHeader';
import BottomNavBar from './components/BottomNavBar';
import ExploreView from './components/ExploreView';
import TourDetailSheet from './components/TourDetailSheet';
import { SavedView, TripsView, ProfileView } from './components/SavedAndTripsViews';
import { TRAVEL_DESTINATIONS } from './data/mobileTravelData';

const USD_TO_ZAR_RATE = 18.5;

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currency, setCurrency] = useState('ZAR');
  const [activeTab, setActiveTab] = useState('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTour, setSelectedTour] = useState(null);

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('mta_saved');
      return saved ? JSON.parse(saved) : ['kruger-safari'];
    } catch {
      return ['kruger-safari'];
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('mta_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('mta_saved', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem('mta_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const formatPrice = (amountUSD) => {
    if (currency === 'ZAR') {
      const zarValue = Math.round(amountUSD * USD_TO_ZAR_RATE);
      return `R ${zarValue.toLocaleString('en-ZA')}`;
    }
    return `$${amountUSD.toLocaleString('en-US')}`;
  };

  const handleToggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBookTour = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setSelectedTour(null);
    setActiveTab('bookings');
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.bookingId !== bookingId));
  };

  const filteredDestinations = useMemo(() => {
    return TRAVEL_DESTINATIONS.filter((dest) => {
      const matchesCategory = activeCategory === 'All' || dest.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        dest.title.toLowerCase().includes(q) ||
        dest.location.toLowerCase().includes(q) ||
        dest.tag.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const savedDestinations = useMemo(
    () => TRAVEL_DESTINATIONS.filter((dest) => savedIds.includes(dest.id)),
    [savedIds]
  );

  return (
    <div className="min-h-screen bg-bg-surface-subtle flex justify-center items-start sm:py-8 sm:px-4 font-body text-text-body">
      {/* Mobile Viewport Shell */}
      <div className="w-full max-w-md min-h-screen sm:min-h-[844px] sm:my-auto bg-bg-canvas flex flex-col justify-between shadow-xl border border-border-subtle sm:rounded-[32px] overflow-hidden relative">
        <MobileHeader
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((d) => !d)}
          currency={currency}
          onToggleCurrency={() => setCurrency((c) => (c === 'ZAR' ? 'USD' : 'ZAR'))}
        />

        <main className="flex-1 pb-6">
          {activeTab === 'explore' && (
            <ExploreView
              destinations={filteredDestinations}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              onSelectTour={setSelectedTour}
              formatPrice={formatPrice}
            />
          )}

          {activeTab === 'saved' && (
            <SavedView
              savedDestinations={savedDestinations}
              onToggleSave={handleToggleSave}
              onSelectTour={setSelectedTour}
              onExploreRedirect={() => setActiveTab('explore')}
              formatPrice={formatPrice}
            />
          )}

          {activeTab === 'bookings' && (
            <TripsView
              bookings={bookings}
              onCancelBooking={handleCancelBooking}
              onExploreRedirect={() => setActiveTab('explore')}
              formatPrice={formatPrice}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              savedCount={savedIds.length}
              bookingsCount={bookings.length}
              currency={currency}
              onToggleCurrency={() => setCurrency((c) => (c === 'ZAR' ? 'USD' : 'ZAR'))}
              darkMode={darkMode}
              onToggleTheme={() => setDarkMode((d) => !d)}
            />
          )}
        </main>

        <BottomNavBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          savedCount={savedIds.length}
          bookingsCount={bookings.length}
        />

        {selectedTour && (
          <TourDetailSheet
            tour={selectedTour}
            onClose={() => setSelectedTour(null)}
            isSaved={savedIds.includes(selectedTour.id)}
            onToggleSave={handleToggleSave}
            onBookTour={handleBookTour}
            formatPrice={formatPrice}
          />
        )}
      </div>
    </div>
  );
}
