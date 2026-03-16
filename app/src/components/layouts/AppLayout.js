'use client';

import React from 'react';
import { Box, Container, Grid } from '@mui/material';
import { Header } from '../navigation/Header';
import { Footer } from '../navigation/Footer';
import { MobileBottomNav } from '../navigation/MobileBottomNav';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { LoadingProvider } from '../common/LoadingProvider';

/**
 * AppLayout Component
 * Single Responsibility: Main application layout with navigation and error handling
 * Dependency Inversion: Depends on abstractions (Header, Footer, ErrorBoundary)
 */
export const AppLayout = ({ children, showHeader = true, showFooter = true }) => {
  return (
    <ErrorBoundary>
      <LoadingProvider>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            width: '100%',
          }}
        >
          {showHeader && <Header />}
          
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
            }}
          >
            <Box sx={{ flexGrow: 1, py: 0, px: 0, m: 0 }}>
              {children}
            </Box>
          </Box>
          
          {showFooter && <Footer />}
        </Box>
      </LoadingProvider>
    </ErrorBoundary>
  );
};

/**
 * MobileAppLayout Component
 * Single Responsibility: Mobile-specific layout with bottom navigation
 */
export const MobileAppLayout = ({ children }) => {
  return (
    <LoadingProvider>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          width: '100%',
          // Mobile-specific optimizations
          touchAction: 'manipulation',
          WebkitTouchCallout: 'none',
          WebkitUserSelect: 'none',
          userSelect: 'none',
          position: 'relative',
          paddingBottom: '64px', // Space for bottom navigation
        }}
      >
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: '100%',
            px: 0, // No padding for mobile
            m: 0,
            overflowX: 'hidden',
          }}
        >
          {children}
        </Box>
        
        <MobileBottomNav />
      </Box>
    </LoadingProvider>
  );
};

/**
 * MobileHeroLayout Component
 * Single Responsibility: Full-screen mobile layout without header/footer for hero sections
 */
export const MobileHeroLayout = ({ children }) => {
  return (
    <LoadingProvider>
      <Box
        sx={{
          width: '100%',
          height: '100vh',
          margin: 0,
          padding: 0,
          // Mobile-specific optimizations
          touchAction: 'manipulation',
          WebkitTouchCallout: 'none',
          WebkitUserSelect: 'none',
          userSelect: 'none',
        }}
      >
        {children}
      </Box>
    </LoadingProvider>
  );
};

/**
 * DesktopAppLayout Component
 * Single Responsibility: Desktop-specific layout with optimal spacing
 */
export const DesktopAppLayout = ({ children }) => {
  return (
    <LoadingProvider>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          width: '100%',
        }}
      >
        <Header />
        
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: '100%',
            px: 0, // No padding for desktop
            m: 0,
          }}
        >
          {children}
        </Box>
        
        <Footer />
      </Box>
    </LoadingProvider>
  );
};
