'use client';

import React from 'react';
import { Box, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { Poppins } from 'next/font/google';
import { useDeviceDetection } from '../../utils/deviceDetection';
import { LoadingProvider } from '../common/LoadingProvider';
import { NavigationLoader } from '../common/NavigationLoader';
import { AuthProvider } from '../../hooks/useAuth';
import { BookingDrawerProvider } from '../../hooks/useBookingDrawer';
import { BookingDrawer } from '../common/BookingDrawer';

// Configure Poppins font as per user preference
const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

/**
 * BaseLayout Component
 * Single Responsibility: Provides base layout structure with device-specific rendering
 * Open/Closed Principle: Open for extension, closed for modification
 */
export const BaseLayout = ({ children }) => {
  const { isMobile, deviceType } = useDeviceDetection();

  // MUI Theme with Poppins font and user preferences
  const theme = createTheme({
    typography: {
      fontFamily: poppins.style.fontFamily,
    },
    palette: {
      mode: 'light',
      primary: {
        main: '#4A90E2', // Softer, more glossy blue theme color
      },
      secondary: {
        main: '#FFD700', // Yellow as highlight color only
      },
      background: {
        default: '#ffffff',
        paper: '#ffffff',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            fontFamily: poppins.style.fontFamily,
            '&:focus': {
              outline: 'none', // Remove blue outline as per user preference
            },
            '&:hover': {
              boxShadow: 'none',
            },
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            fontFamily: poppins.style.fontFamily,
          },
        },
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme={false} />
      <Box
        sx={{
          fontFamily: poppins.style.fontFamily,
          margin: 0,
          padding: 0,
          minHeight: '100vh',
          width: '100%',
          backgroundColor: 'background.default',
        }}
      >
        <AuthProvider>
          <LoadingProvider>
            <BookingDrawerProvider>
              <NavigationLoader />
              <BookingDrawer />
              <DeviceSpecificLayout deviceType={deviceType} isMobile={isMobile}>
                {children}
              </DeviceSpecificLayout>
            </BookingDrawerProvider>
          </LoadingProvider>
        </AuthProvider>
      </Box>
    </ThemeProvider>
  );
};

/**
 * DeviceSpecificLayout Component
 * Single Responsibility: Handles device-specific layout rendering
 */
const DeviceSpecificLayout = ({ children, deviceType, isMobile }) => {
  // Render different layouts based on device type
  if (isMobile) {
    return <MobileLayout>{children}</MobileLayout>;
  }
  
  return <DesktopLayout>{children}</DesktopLayout>;
};

/**
 * MobileLayout Component
 * Single Responsibility: Handles mobile-specific layout
 */
const MobileLayout = ({ children }) => {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        margin: 0,
        padding: 0,
      }}
    >
      {children}
    </Box>
  );
};

/**
 * DesktopLayout Component
 * Single Responsibility: Handles desktop-specific layout
 */
const DesktopLayout = ({ children }) => {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        margin: 0,
        padding: 0,
      }}
    >
      {children}
    </Box>
  );
};
