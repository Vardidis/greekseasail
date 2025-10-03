'use client';

import React from 'react';
import { Box } from '@mui/material';
import { HeroSection } from './HeroSection';
import { CruisesSection } from './CruisesSection';

/**
 * MainPage Component
 * Single Responsibility: Main page layout with hero and features sections
 */
export const MainPage = ({ isMobile = false }) => {
  return (
    <Box sx={{ 
      py: 0,
      px: 0,
      m: 0,
      background: 'linear-gradient(135deg, #f5f6f7 0%, #fafbfc 100%)',
      minHeight: 'calc(100vh - 64px)',
    }}>
      {isMobile ? (
        <>
          <Box sx={{ px: '0rem' }}>
            <HeroSection isMobile={true} />
          </Box>
          <Box sx={{ px: '0rem' }}>
            <CruisesSection isMobile={true} />
          </Box>
        </>
      ) : (
        <Box sx={{ px: 0, mx: 0 }}>
          <Box sx={{ px: 0 }}>
            <HeroSection isMobile={false} />
          </Box>
          <Box sx={{ px: 0 }}>
            <CruisesSection isMobile={false} />
          </Box>
        </Box>
      )}
    </Box>
  );
};
