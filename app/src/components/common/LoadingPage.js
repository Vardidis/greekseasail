'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import Image from 'next/image';
import { useTranslations } from '../../lib/languageUtils';

/**
 * LoadingPage Component
 * Single Responsibility: Displays loading screen with breathing logo
 * Multi-language support with automatic detection
 */
export const LoadingPage = () => {
  const { t } = useTranslations();

  return (
    <Box 
      sx={{ 
        height: '100vh',
        width: '100vw',
        backgroundColor: '#f5f5f5',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999,
      }}
    >
      {/* Breathing Logo */}
      <Box
        sx={{
          animation: 'breathe 2s ease-in-out infinite',
          '@keyframes breathe': {
            '0%, 100%': {
              transform: 'scale(1)',
            },
            '50%': {
              transform: 'scale(1.05)',
            },
          },
        }}
      >
        <Image
          src="/gsslogo_simple.png"
          alt={t('appName')}
          width={120}
          height={120}
        />
      </Box>
      
      {/* Loading Text */}
      <Typography 
        variant="h6" 
        sx={{ 
          fontFamily: 'Popp, sans-serif',
          color: '#666',
          mt: 3,
          fontWeight: 500,
        }}
      >
        {t('loading')}
      </Typography>
    </Box>
  );
};
