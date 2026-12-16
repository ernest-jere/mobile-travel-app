# Mobile Travel & Destination Booking App

A mobile-first travel discovery and tour booking application converted from a Figma UI prototype into React and Tailwind CSS v4. Built with a semantic design token architecture supporting instant Light/Dark mode switching and real-time ZAR/USD currency conversion.

## Live Links & Design Artifacts
- **Live Application:** [Vercel Deployment](https://vercel.app)
- **Source Code:** [GitHub Repository](https://github.com)
- **UI Prototype:** [Figma Mobile Design](https://figma.com)

---

## Key Features
- **Design Token–Driven UI:** Wired directly to compiled Tailwind CSS v4 `@theme inline` semantic tokens (`bg-bg-canvas`, `bg-bg-surface-card`, `bg-brand-primary`, `px-screen-pad`, `gap-card-gap`, `rounded-pill`).
- **Dual-Theme Support:** Seamless toggling between Slate Light mode and Obsidian Dark mode via `.dark` CSS custom property overrides.
- **Multi-Currency Conversion:** Instant switching between South African Rand (`ZAR`) and US Dollars (`USD`) across destination cards, tour detail sheets, and confirmed itineraries.
- **Search, Filter & Sort:** Real-time keyword search, horizontal category filter pills (`All`, `Safari`, `Beach`, `City`, `Mountains`), and dynamic sorting (`Featured`, `Lowest Price`, `Top Rated`).
- **Interactive Booking Drawer:** Slide-up `TourDetailSheet` with departure date selection, guest counter, dynamic total calculation, and one-tap reservation generation.
- **Persistent State:** Saved wishlists and confirmed trip bookings persisted in `localStorage` with live badge counters in the bottom navigation bar.

---

## Tech Stack
- **Frontend:** React 19, Vite
- **Styling:** Tailwind CSS v4 (`@theme inline` semantic token pipeline)
- **Icons:** Lucide React
- **Typography:** Poppins (Headings) & Inter (Body)

---

## Project Structure
```text
mobile-travel-app/
├── src/
│   ├── components/
│   │   ├── MobileHeader.jsx         # Sticky top bar with location, currency & theme toggles
│   │   ├── ExploreView.jsx          # Search bar, category chips, sort controls & destination cards
│   │   ├── TourDetailSheet.jsx      # Bottom sheet modal for tour highlights & booking form
│   │   ├── SavedAndTripsViews.jsx   # Saved wishlist, confirmed trips & traveler profile views
│   │   └── BottomNavBar.jsx         # Sticky tab navigation with live wishlist & trip badges
│   ├── data/
│   │   └── mobileTravelData.js      # Curated tour packages, pricing & category constants
│   ├── App.jsx                      # State management, currency formatting & viewport shell
│   └── index.css                    # Tailwind CSS v4 import & compiled design tokens
└── package.json
