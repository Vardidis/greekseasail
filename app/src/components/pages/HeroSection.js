'use client';

import React, { useEffect, useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useLoading } from '../common/LoadingProvider';
import { useBookingDrawer } from '../../hooks/useBookingDrawer';
import Link from 'next/link';

/**
 * HeroSection Component
 * Single Responsibility: Displays the hero section with title and subtitle
 */
export const HeroSection = ({ isMobile = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();
  const { showLoading } = useLoading();
  const { openBookingDrawer } = useBookingDrawer();
  
  const navigateWithLoading = (path) => {
    showLoading();
    router.push(path);
  };

  useEffect(() => {
    // Trigger fade-in animation after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Box sx={{ 
      textAlign: 'center', 
      mb: 0,
      py: 0,
      pb: '2rem',
      px: 0,
      mx: 0,
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        width: '200px',
        height: '100%',
        background: 'linear-gradient(90deg, rgba(74, 144, 226, 0.15), rgba(74, 144, 226, 0.08), transparent)',
        zIndex: 0,
      },
      '&::after': {
        content: '""',
        position: 'absolute',
        top: 0,
        right: 0,
        width: '200px',
        height: '100%',
        background: 'linear-gradient(270deg, rgba(74, 144, 226, 0.15), rgba(74, 144, 226, 0.08), transparent)',
        zIndex: 0,
      },
    }}>
      <Typography 
        variant={isMobile ? "h3" : "h2"}
        sx={{ 
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 700,
          color: '#4A90E2',
          pt: '1rem',
          mb: isMobile ? '0.5rem' : 3,
          background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 30%, #2E6DA4 70%, #1E5A8A 100%)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
          transition: 'all 0.8s ease-out',
          position: 'relative',
          display: 'inline-block',
          zIndex: 1,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 30%, #2E6DA4 70%, #1E5A8A 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'blur(8px)',
            opacity: 0.3,
            zIndex: -1,
            animation: isVisible ? 'glow 2s ease-in-out infinite alternate' : 'none',
            '@keyframes glow': {
              '0%': {
                filter: 'blur(8px) brightness(1)',
                opacity: 0.3,
              },
              '100%': {
                filter: 'blur(12px) brightness(1.2)',
                opacity: 0.5,
              },
            },
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: '50%',
            left: '-10px',
            right: '-10px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #4A90E2, transparent)',
            transform: 'translateY(-50%)',
            opacity: isVisible ? 1 : 0,
            animation: isVisible ? 'curvyShimmer 4s ease-in-out infinite' : 'none',
            borderRadius: '1px',
            '@keyframes curvyShimmer': {
              '0%': {
                transform: 'translateY(-50%) translateX(-100%)',
                opacity: 0,
                borderRadius: '1px',
              },
              '20%': {
                transform: 'translateY(-50%) translateX(-60%)',
                opacity: 0.4,
                borderRadius: '8px 1px 1px 8px',
              },
              '40%': {
                transform: 'translateY(-50%) translateX(-20%)',
                opacity: 0.8,
                borderRadius: '12px 2px 2px 12px',
              },
              '50%': {
                transform: 'translateY(-50%) translateX(0%)',
                opacity: 1,
                borderRadius: '15px 3px 3px 15px',
              },
              '60%': {
                transform: 'translateY(-50%) translateX(20%)',
                opacity: 0.8,
                borderRadius: '12px 2px 2px 12px',
              },
              '80%': {
                transform: 'translateY(-50%) translateX(60%)',
                opacity: 0.4,
                borderRadius: '8px 1px 1px 8px',
              },
              '100%': {
                transform: 'translateY(-50%) translateX(100%)',
                opacity: 0,
                borderRadius: '1px',
              },
            },
          },
          '&:hover': {
            transform: 'scale(1.05)',
            transition: 'transform 0.3s ease-in-out',
          },
        }}
      >
        Triada
      </Typography>
      <Typography 
        variant={isMobile ? "h6" : "h5"}
        sx={{ 
          fontFamily: 'Poppins, sans-serif',
          color: '#666',
          fontWeight: 400,
          maxWidth: isMobile ? '280px' : '600px',
          mx: 'auto',
          lineHeight: 1.4,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease-out 0.3s', // 0.3s delay for subtitle
          mb: 3,
        }}
      >
        {isMobile 
          ? 'Κάντε κράτηση για το ταξίδι σας στο σκάφος μας'
          : 'Ανακαλύψτε το σκάφος Triada και κάντε κράτηση για το ονειρικό σας ταξίδι στη θάλασσα'
        }
      </Typography>
      
      {/* Action Buttons */}
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          justifyContent: 'center',
          flexDirection: 'row',
          alignItems: 'center',
          flexWrap: 'wrap',
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease-out 0.6s', // 0.6s delay for buttons
          position: 'relative',
          zIndex: 2,
          pointerEvents: 'auto',
        }}
      >
        <Button
          variant="contained"
          onClick={openBookingDrawer}
          sx={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 600,
            px: 3,
            py: 1.5,
            borderRadius: 2,
            textTransform: 'none',
            fontSize: '0.9rem',
            width: '160px',
            background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
            boxShadow: '0 4px 16px rgba(74, 144, 226, 0.3)',
            transition: 'all 0.3s ease-in-out',
            '&:hover': {
              background: 'linear-gradient(135deg, #357ABD 0%, #2E6DA4 100%)',
              boxShadow: '0 8px 24px rgba(74, 144, 226, 0.4)',
              transform: 'translateY(-2px)',
            },
            '&:focus': {
              outline: 'none',
            },
          }}
        >
          Κράτηση
        </Button>
        <Button
          onClick={() => navigateWithLoading('/our-ship')}
          variant="outlined"
          sx={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 600,
            px: 3,
            py: 1.5,
            borderRadius: 2,
            textTransform: 'none',
            fontSize: '0.9rem',
            width: '160px',
            color: '#4A90E2',
            borderColor: '#4A90E2',
            borderWidth: '2px',
            cursor: 'pointer',
            transition: 'all 0.3s ease-in-out',
            '&:hover': {
              borderColor: '#357ABD',
              color: '#357ABD',
              backgroundColor: 'rgba(74, 144, 226, 0.05)',
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 16px rgba(74, 144, 226, 0.2)',
            },
            '&:focus': {
              outline: 'none',
            },
          }}
        >
          Το σκάφος μας
        </Button>
      </Box>
    </Box>
  );
};
