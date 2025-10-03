'use client';

import React from 'react';
import { useDeviceDetection } from '../utils/deviceDetection';
import { MobileAppLayout } from '../components/layouts/AppLayout';
import { DesktopAppLayout } from '../components/layouts/AppLayout';
import { MainPage } from '../components/pages/MainPage';

/**
 * Home Page Component
 * Single Responsibility: Displays the main landing page
 * Device-specific rendering as per user requirements
 */
export default function Home() {
  const { isMobile, deviceType } = useDeviceDetection();

  // Render mobile layout
  if (isMobile) {
    return (
      <MobileAppLayout>
        <MainPage isMobile={true} />
      </MobileAppLayout>
    );
  }

  // Render desktop layout
  return (
    <DesktopAppLayout>
      <MainPage isMobile={false} />
    </DesktopAppLayout>
  );
}
