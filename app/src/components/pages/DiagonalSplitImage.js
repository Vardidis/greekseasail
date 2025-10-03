'use client';

import React from 'react';
import { Box } from '@mui/material';

/**
 * DiagonalSplitImage Component
 * Single Responsibility: Displays two images with diagonal split effect
 */
export const DiagonalSplitImage = ({ 
  dayImage = '/day-ship.jpg', 
  nightImage = '/night-ship.jpg',
  height = '300px',
  isMobile = false 
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: isMobile ? '250px' : height,
        overflow: 'hidden',
        borderRadius: 4,
        boxShadow: '0 8px 32px rgba(74, 144, 226, 0.15)',
        border: '1px solid rgba(74, 144, 226, 0.1)',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          boxShadow: '0 12px 40px rgba(74, 144, 226, 0.2)',
          transform: 'translateY(-4px)',
        },
      }}
    >
      {/* Day Image (Top Left) */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${dayImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          clipPath: 'polygon(0 0, 100% 0, 0 100%)',
          zIndex: 2,
        }}
      />
      
      {/* Night Image (Bottom Right) */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${nightImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
          zIndex: 1,
        }}
      />
      
      {/* Diagonal Line Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, transparent 49%, rgba(74, 144, 226, 0.1) 50%, transparent 51%)',
          zIndex: 3,
        }}
      />
      
    </Box>
  );
};
