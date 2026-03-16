'use client';

import React from 'react';
import { Box, ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from '../hooks/useAuth';
import { ProtectedRoute } from './ProtectedRoute';
import { TopMenu } from './TopMenu';
import { usePathname } from 'next/navigation';

// Centralized color configuration
const colors = {
  primary: '#F4814E',        // Orange highlight
  primaryDark: '#E56B37',    // Darker orange for hover
  primaryLight: 'rgba(244, 129, 78, 0.1)', // Light orange for backgrounds
  text: {
    primary: '#1a1a1a',      // Near black for primary text
    secondary: '#4a4a4a',    // Dark gray for secondary text
    tertiary: '#666666',     // Medium gray for tertiary text
  },
  background: {
    default: '#fafafa',
    paper: '#ffffff',
  },
  border: 'rgba(0, 0, 0, 0.08)',
};

const theme = createTheme({
  typography: {
    fontFamily: '"Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    allVariants: {
      color: colors.text.primary,
      fontFamily: '"Poppins", sans-serif',
    },
  },
  palette: {
    mode: 'light',
    primary: {
      main: colors.primary,
      dark: colors.primaryDark,
      light: colors.primaryLight,
    },
    secondary: {
      main: '#FFD700',
    },
    background: {
      default: colors.background.default,
      paper: colors.background.paper,
    },
    text: {
      primary: colors.text.primary,
      secondary: colors.text.secondary,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          '&:focus': {
            outline: 'none',
          },
        },
        contained: {
          backgroundColor: colors.primary,
          color: '#ffffff',
          boxShadow: `0 4px 12px ${colors.primaryLight}`,
          '&:hover': {
            backgroundColor: colors.primaryDark,
            boxShadow: `0 6px 16px ${colors.primaryLight}`,
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          color: colors.text.primary,
        },
        body2: {
          color: colors.text.tertiary,
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: '"Poppins", sans-serif !important',
          color: colors.text.primary,
        },
        '*': {
          fontFamily: '"Poppins", sans-serif !important',
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        InputLabelProps: {
          sx: { fontFamily: '"Poppins", sans-serif' },
        },
        InputProps: {
          sx: { fontFamily: '"Poppins", sans-serif' },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: '"Poppins", sans-serif',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: '"Poppins", sans-serif',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        root: {
          '& *': {
            fontFamily: '"Poppins", sans-serif',
          },
        },
      },
    },
  },
});

// Export colors for use in components
export { colors };

const LayoutContent = ({ children }) => {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  return (
    <>
      {isLoginPage ? (
        // Login page doesn't need protection or TopMenu
        children
      ) : (
        <ProtectedRoute>
          <Box
            sx={{
              minHeight: '100vh',
              width: '100%',
              backgroundColor: 'background.default',
            }}
          >
            <TopMenu />
            <Box
              sx={{
                paddingTop: 'calc(56px + 1rem)',
                paddingX: '1rem',               
                paddingBottom: '2rem',
              }}
            >
              {children}
            </Box>
          </Box>
        </ProtectedRoute>
      )}
    </>
  );
};

export const BaseLayout = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme={false} />
      <AuthProvider>
        <LayoutContent>{children}</LayoutContent>
      </AuthProvider>
    </ThemeProvider>
  );
};

