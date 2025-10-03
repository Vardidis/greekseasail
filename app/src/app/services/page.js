'use client';

import React from 'react';
import { Box } from '@mui/material';
import { CruisesSection } from '../../components/pages/CruisesSection';
import { useDeviceDetection } from '../../utils/deviceDetection';
import { Header } from '../../components/navigation/Header';
import { Footer } from '../../components/navigation/Footer';

export default function ServicesPage() {
  const { isMobile } = useDeviceDetection();

  return (
    <Box sx={{ py: 0, px: 0, m: 0, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Box component="main" sx={{ flexGrow: 1, px: 0 }}>
        <CruisesSection isMobile={!!isMobile} />
      </Box>
      <Footer />
    </Box>
  );
}


