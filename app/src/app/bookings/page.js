'use client';

import React from 'react';
import { useDeviceDetection } from '../../utils/deviceDetection';
import { MobileAppLayout, DesktopAppLayout } from '../../components/layouts/AppLayout';
import { BookingsPage } from '../../components/pages/BookingsPage';

export default function Bookings() {
  const { deviceType, isMobile } = useDeviceDetection();

  if (isMobile) {
    return (
      <MobileAppLayout>
        <BookingsPage isMobile={true} />
      </MobileAppLayout>
    );
  }

  return (
    <DesktopAppLayout>
      <BookingsPage isMobile={false} />
    </DesktopAppLayout>
  );
}
