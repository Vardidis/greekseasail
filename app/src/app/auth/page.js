'use client';

import React from 'react';
import { useDeviceDetection } from '../../utils/deviceDetection';
import { MobileAppLayout, DesktopAppLayout } from '../../components/layouts/AppLayout';
import { AuthPage } from '../../components/pages/AuthPage';

export default function Auth() {
  const { isMobile, deviceType } = useDeviceDetection();

  if (isMobile) {
    return (
      <MobileAppLayout>
        <AuthPage isMobile={true} />
      </MobileAppLayout>
    );
  }

  return (
    <DesktopAppLayout>
      <AuthPage isMobile={false} />
    </DesktopAppLayout>
  );
}
