'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  HomeIcon, 
  CalendarIcon, 
  PhoneIcon, 
  UserIcon
} from '@heroicons/react/24/outline';
import { 
  HomeIcon as HomeIconSolid, 
  CalendarIcon as CalendarIconSolid, 
  PhoneIcon as PhoneIconSolid, 
  UserIcon as UserIconSolid
} from '@heroicons/react/24/solid';

/**
 * MobileBottomNav Component
 * Single Responsibility: Bottom navigation bar for mobile devices
 */
export const MobileBottomNav = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [activeRoute, setActiveRoute] = useState(pathname);

  useEffect(() => {
    setActiveRoute(pathname);
  }, [pathname]);

  const navigationItems = [
    {
      name: 'Αρχική',
      href: '/',
      icon: HomeIcon,
      iconSolid: HomeIconSolid,
    },
    {
      name: 'Κρατήσεις',
      href: '/bookings',
      icon: CalendarIcon,
      iconSolid: CalendarIconSolid,
    },
    {
      name: 'Επικοινωνία',
      href: '/contact',
      icon: PhoneIcon,
      iconSolid: PhoneIconSolid,
    },
    {
      name: 'Προφίλ',
      href: '/auth',
      icon: UserIcon,
      iconSolid: UserIconSolid,
    },
  ];

  const handleNavigation = (href) => {
    setActiveRoute(href);
    router.push(href);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg safe-area-bottom">
      <div className="flex justify-around items-center h-16 px-2">
        {navigationItems.map((item) => {
          const isActive = activeRoute === item.href;
          const IconComponent = isActive ? item.iconSolid : item.icon;
          
          return (
            <button
              key={item.name}
              onClick={() => handleNavigation(item.href)}
              className={`
                flex flex-col items-center justify-center
                flex-1 h-full
                transition-colors duration-200
                ${isActive 
                  ? 'text-[#4A90E2]' 
                  : 'text-gray-500 hover:text-gray-700'
                }
              `}
              aria-label={item.name}
            >
              <IconComponent 
                className={`w-6 h-6 mb-1 ${isActive ? 'scale-110' : ''} transition-transform duration-200`}
              />
              <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

