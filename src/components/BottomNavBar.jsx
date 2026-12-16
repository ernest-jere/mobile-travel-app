import React from 'react';
import { Compass, Heart, CalendarCheck, User } from 'lucide-react';

export default function BottomNavBar({ activeTab, onTabChange, savedCount, bookingsCount }) {
  const tabs = [
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'saved', label: 'Saved', icon: Heart, badge: savedCount },
    { id: 'bookings', label: 'Trips', icon: CalendarCheck, badge: bookingsCount },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <nav className="sticky bottom-0 z-30 bg-bg-surface-card/95 backdrop-blur-md border-t border-border-subtle px-screen-pad py-2.5">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex flex-col items-center gap-1 py-1 px-3 rounded-pill transition-colors cursor-pointer ${
                isActive ? 'text-brand-primary' : 'text-text-body hover:text-text-heading'
              }`}
            >
              <div className="relative">
                <Icon size={20} className={isActive ? 'stroke-[2.4]' : ''} />
                {tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-pill bg-brand-primary text-white text-[10px] font-bold flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-bold tracking-wide">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
