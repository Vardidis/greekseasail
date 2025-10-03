'use client';

import React from 'react';
import { useDeviceDetection } from '../../utils/deviceDetection';
import { AuthPage } from '../../components/pages/AuthPage';

export default function Auth() {
  const { isMobile, deviceType } = useDeviceDetection();

  return <AuthPage isMobile={isMobile} />;
}
