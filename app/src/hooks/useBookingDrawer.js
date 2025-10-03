'use client';

import { createContext, useContext, useState } from 'react';

const BookingDrawerContext = createContext();

export function BookingDrawerProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const openBookingDrawer = () => {
    setIsOpen(true);
  };

  const closeBookingDrawer = () => {
    setIsOpen(false);
  };

  const value = {
    isOpen,
    openBookingDrawer,
    closeBookingDrawer,
  };

  return (
    <BookingDrawerContext.Provider value={value}>
      {children}
    </BookingDrawerContext.Provider>
  );
}

export function useBookingDrawer() {
  const context = useContext(BookingDrawerContext);
  if (!context) {
    throw new Error('useBookingDrawer must be used within a BookingDrawerProvider');
  }
  return context;
}
