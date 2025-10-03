'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Box, Backdrop, CircularProgress, Typography } from '@mui/material';
import { LoadingPage } from './LoadingPage';

/**
 * Loading Context
 * Single Responsibility: Manages global loading state
 * Dependency Inversion: Provides abstraction for loading state management
 */
const LoadingContext = createContext();

/**
 * LoadingProvider Component
 * Single Responsibility: Provides loading state management across the app
 * Open/Closed Principle: Open for extension with custom loading components
 */
export const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [loadingProgress, setLoadingProgress] = useState(0);

  /**
   * Show loading with optional message and progress
   * @param {string} message - Loading message
   * @param {number} progress - Progress percentage (0-100)
   */
  const showLoading = useCallback((message = 'Φόρτωση...', progress = 0) => {
    setLoading(true);
    setLoadingMessage(message);
    setLoadingProgress(progress);
  }, []);

  /**
   * Hide loading
   */
  const hideLoading = useCallback(() => {
    setLoading(false);
    setLoadingMessage('');
    setLoadingProgress(0);
  }, []);

  /**
   * Update loading progress
   * @param {number} progress - Progress percentage (0-100)
   */
  const updateProgress = useCallback((progress) => {
    setLoadingProgress(Math.max(0, Math.min(100, progress)));
  }, []);

  /**
   * Update loading message
   * @param {string} message - New loading message
   */
  const updateMessage = useCallback((message) => {
    setLoadingMessage(message);
  }, []);

  const value = {
    loading,
    loadingMessage,
    loadingProgress,
    showLoading,
    hideLoading,
    updateProgress,
    updateMessage,
  };

  return (
    <LoadingContext.Provider value={value}>
      {children}
      {loading && <LoadingPage />}
    </LoadingContext.Provider>
  );
};

/**
 * Custom hook to use loading context
 * @returns {object} Loading context value
 */
export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within a LoadingProvider');
  }
  return context;
};

/**
 * LoadingBackdrop Component
 * Single Responsibility: Renders loading overlay
 */
const LoadingBackdrop = ({ open, message, progress }) => {
  return (
    <Backdrop
      sx={{
        color: '#fff',
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(2px)',
      }}
      open={open}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <CircularProgress 
          size={60}
          sx={{
            color: 'white',
            '& .MuiCircularProgress-circle': {
              strokeLinecap: 'round',
            },
          }}
        />
        
        {message && (
          <Typography
            variant="h6"
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 500,
              color: 'white',
              textAlign: 'center',
              maxWidth: 300,
            }}
          >
            {message}
          </Typography>
        )}

        {progress > 0 && (
          <Box
            sx={{
              width: 200,
              height: 4,
              backgroundColor: 'rgba(255, 255, 255, 0.3)',
              borderRadius: 2,
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                width: `${progress}%`,
                height: '100%',
                backgroundColor: 'white',
                borderRadius: 2,
                transition: 'width 0.3s ease-in-out',
              }}
            />
          </Box>
        )}
      </Box>
    </Backdrop>
  );
};

/**
 * LoadingButton Component
 * Single Responsibility: Button with built-in loading state
 * Reusable component following DRY principle
 */
export const LoadingButton = ({ 
  loading = false, 
  loadingMessage = 'Φόρτωση...', 
  children, 
  disabled, 
  ...props 
}) => {
  const { showLoading, hideLoading } = useLoading();

  const handleClick = async (event) => {
    if (loading) return;

    try {
      showLoading(loadingMessage);
      if (props.onClick) {
        await props.onClick(event);
      }
    } catch (error) {
      console.error('Button action failed:', error);
      throw error;
    } finally {
      hideLoading();
    }
  };

  return (
    <Box
      component="button"
      disabled={disabled || loading}
      onClick={handleClick}
      sx={{
        ...props.sx,
        position: 'relative',
        opacity: loading ? 0.7 : 1,
        cursor: loading ? 'not-allowed' : 'pointer',
        '&:focus': {
          outline: 'none',
        },
      }}
      {...props}
    >
      {children}
      {loading && (
        <CircularProgress
          size={20}
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            marginTop: '-10px',
            marginLeft: '-10px',
          }}
        />
      )}
    </Box>
  );
};
