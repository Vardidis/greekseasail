'use client';

import React from 'react';
import { useDeviceDetection } from '../../utils/deviceDetection';
import { MobileAppLayout } from '../../components/layouts/AppLayout';
import { DesktopAppLayout } from '../../components/layouts/AppLayout';
import { OurShipPage } from '../../components/pages/OurShipPage';

/**
 * Our Ship Page Component
 * Single Responsibility: Displays information about the ship with photo carousel
 * Device-specific rendering as per user requirements
 */
export default function OurShip() {
  const { isMobile, deviceType } = useDeviceDetection();

  // Render mobile layout
  if (isMobile) {
    return (
      <MobileAppLayout>
        <OurShipPage isMobile={true} />
      </MobileAppLayout>
    );
  }

  // Render desktop layout
  return (
    <DesktopAppLayout>
      <OurShipPage isMobile={false} />
    </DesktopAppLayout>
  );
}
