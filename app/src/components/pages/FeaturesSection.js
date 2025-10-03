'use client';

import React from 'react';
import { Box } from '@mui/material';
import { DiagonalSplitImage } from './DiagonalSplitImage';

/**
 * FeaturesSection Component
 * Single Responsibility: Displays the features/services of the ship
 */
export const FeaturesSection = ({ isMobile = false }) => {
  if (isMobile) {
    return (
      <Box sx={{ mt: 2 }}>
        {/* Diagonal Split Image */}
        <Box sx={{ mb: 4 }}>
          <DiagonalSplitImage 
            dayImage="/2025-05-22.webp" 
            nightImage="/2025-05-24.jpg"
            isMobile={true}
          />
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      {/* Diagonal Split Image */}
      <Box sx={{ mb: 4 }}>
        <DiagonalSplitImage 
          dayImage="/2025-05-22.webp" 
          nightImage="/2025-05-24.jpg"
          height="400px"
          isMobile={false}
        />
      </Box>
    </Box>
  );
};
