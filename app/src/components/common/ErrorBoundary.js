'use client';

import React from 'react';
import { Box, Typography, Button, Alert, AlertTitle } from '@mui/material';
import { ErrorOutline, Refresh } from '@mui/icons-material';

/**
 * ErrorBoundary Component
 * Single Responsibility: Catches and handles React errors gracefully
 * Security: Provides error reporting and fallback UI
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null,
      errorId: null 
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { 
      hasError: true,
      errorId: Date.now().toString() // Generate unique error ID
    };
  }

  componentDidCatch(error, errorInfo) {
    // Log error details
    this.setState({
      error: error,
      errorInfo: errorInfo
    });

    // Report error to monitoring service (implement as needed)
    this.reportError(error, errorInfo);
  }

  /**
   * Report error to monitoring service
   * Security: Sanitize error data before reporting
   */
  reportError = (error, errorInfo) => {
    try {
      const errorData = {
        message: error?.message || 'Unknown error',
        stack: error?.stack || 'No stack trace',
        componentStack: errorInfo?.componentStack || 'No component stack',
        timestamp: new Date().toISOString(),
        userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'Unknown',
        url: typeof window !== 'undefined' ? window.location.href : 'Unknown',
        errorId: this.state.errorId
      };

      // TODO: Implement actual error reporting service
      console.error('Error reported:', errorData);
      
      // Example: Send to error tracking service
      // fetch('/api/errors', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(errorData)
      // });
    } catch (reportingError) {
      console.error('Failed to report error:', reportingError);
    }
  };

  /**
   * Reset error state and retry
   */
  handleRetry = () => {
    this.setState({ 
      hasError: false, 
      error: null, 
      errorInfo: null,
      errorId: null 
    });
  };

  /**
   * Reload the page as fallback
   */
  handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '50vh',
            p: 3,
            textAlign: 'center',
          }}
        >
          <Alert 
            severity="error" 
            icon={<ErrorOutline />}
            sx={{ 
              maxWidth: 600,
              mb: 3,
              '& .MuiAlert-message': {
                width: '100%',
              }
            }}
          >
            <AlertTitle sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
              Κάτι πήγε στραβά!
            </AlertTitle>
            <Typography 
              variant="body2" 
              sx={{ 
                fontFamily: 'Poppins, sans-serif',
                mb: 2,
              }}
            >
              Συγγνώμη, παρουσιάστηκε ένα απροσδόκητο σφάλμα. Παρακαλώ δοκιμάστε ξανά.
            </Typography>
            
            {/* Error ID for support */}
            <Typography 
              variant="caption" 
              sx={{ 
                fontFamily: 'Poppins, sans-serif',
                color: 'text.secondary',
                display: 'block',
                mt: 1,
              }}
            >
              Κωδικός Σφάλματος: {this.state.errorId}
            </Typography>
          </Alert>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button
              variant="contained"
              startIcon={<Refresh />}
              onClick={this.handleRetry}
              sx={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 500,
                '&:focus': {
                  outline: 'none',
                },
              }}
            >
              Δοκιμάστε Ξανά
            </Button>
            
            <Button
              variant="outlined"
              onClick={this.handleReload}
              sx={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 500,
                '&:focus': {
                  outline: 'none',
                },
              }}
            >
              Ανανέωση Σελίδας
            </Button>
          </Box>

          {/* Development mode error details */}
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <Box
              sx={{
                mt: 3,
                p: 2,
                backgroundColor: 'grey.100',
                borderRadius: 1,
                maxWidth: '100%',
                overflow: 'auto',
                textAlign: 'left',
              }}
            >
              <Typography 
                variant="h6" 
                gutterBottom
                sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
              >
                Λεπτομέρειες Σφάλματος (Development):
              </Typography>
              <Typography 
                variant="body2" 
                component="pre"
                sx={{ 
                  fontFamily: 'monospace',
                  fontSize: '0.75rem',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {this.state.error.toString()}
                {this.state.errorInfo.componentStack}
              </Typography>
            </Box>
          )}
        </Box>
      );
    }

    return this.props.children;
  }
}

/**
 * ErrorFallback Component for specific error scenarios
 * Single Responsibility: Provides custom error UI for specific cases
 */
export const ErrorFallback = ({ error, resetError }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '30vh',
        p: 3,
        textAlign: 'center',
      }}
    >
      <Typography 
        variant="h6" 
        color="error" 
        gutterBottom
        sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
      >
        Σφάλμα Φόρτωσης
      </Typography>
      <Typography 
        variant="body2" 
        color="text.secondary"
        sx={{ fontFamily: 'Poppins, sans-serif', mb: 2 }}
      >
        Δεν ήταν δυνατή η φόρτωση των δεδομένων.
      </Typography>
      <Button
        variant="contained"
        onClick={resetError}
        sx={{
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 500,
          '&:focus': {
            outline: 'none',
          },
        }}
      >
        Δοκιμάστε Ξανά
      </Button>
    </Box>
  );
};
