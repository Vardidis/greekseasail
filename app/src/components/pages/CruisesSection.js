'use client';

import React, { useState, useRef } from 'react';
import { Box, Typography, Grid } from '@mui/material';
import { StarIcon } from '@heroicons/react/24/solid';
import { useBookingDrawer } from '../../hooks/useBookingDrawer';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export const CruisesSection = ({ isMobile = false }) => {
  const { openBookingDrawer } = useBookingDrawer();
  const router = useRouter();

  const cruises = [
    {
      title: 'Ημερήσια',
      description: 'Απολαύστε μια μοναδική εμπειρία με ημερήσια ή βραδινή κρουαζιέρα στον Θερμαϊκό',
      duration: '3-5 ώρες',
      price: '€300',
      image: '/2025-05-22.webp',
    },
    {
      title: 'Εβδομαδιαία',
      description: 'Εξερευνήστε τα πιο όμορφα νησιά του Αιγαίου σε μια εβδομαδιαία περιπέτεια γεμάτη ηλιοβασιλέματα.',
      duration: '7 ημέρες',
      price: 'Από €2,100',
      image: '/1.webp',
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === cruises.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? cruises.length - 1 : prev - 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  const renderCruiseCard = (cruise, index) => (
    <Box
      key={index}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        minWidth: '100%',
      }}
    >
      {/* Image with Overlay Text */}
      <Box sx={{ borderRadius: 3, overflow: 'hidden', position: 'relative', height: isMobile ? 250 : 300 }}>
        <Image
          src={cruise.image}
          alt={cruise.title}
          layout="fill"
          objectFit="cover"
        />
        {/* Rating Chip */}
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            zIndex: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '20px',
            px: 1.5,
            py: 0.75,
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          <Typography
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              fontSize: '0.875rem',
              color: '#333',
            }}
          >
            4.8
          </Typography>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              '& svg': {
                width: 16,
                height: 16,
                color: '#FFD700',
              },
            }}
          >
            <StarIcon />
          </Box>
        </Box>
        {/* Gradient Overlay */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
            p: 3,
            pt: 4,
          }}
        >
          {/* Title */}
          <Typography
            variant="h5"
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              color: '#ffffff',
              mb: 0.5,
              textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            {cruise.title}
          </Typography>

          {/* Description */}
          <Typography
            variant="body2"
            sx={{
              fontFamily: 'Poppins, sans-serif',
              color: '#ffffff',
              lineHeight: 1.4,
              textShadow: '0 1px 2px rgba(0,0,0,0.3)',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {cruise.description}
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ 
      py: '2rem', 
      px: isMobile ? '1rem' : '2rem',
    }}>
      {/* Section Title */}
      <Box sx={{ textAlign: 'left', mb: 4 }}>
        <Typography
          sx={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            color: '#555',
            mb: 1,
            fontSize: '1.2rem',
          }}
        >
          Οι Κρουαζιέρες μας
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontFamily: 'Poppins, sans-serif',
            color: '#666',
            maxWidth: 600,
          }}
        >
          Επιλέξτε την ιδανική κρουαζιέρα για εσάς
        </Typography>
      </Box>

      {/* Cruise Cards */}
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        {isMobile ? (
          // Mobile Carousel
          <Box
            sx={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 3,
              px: 0,
            }}
          >
            <Box
              ref={carouselRef}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              sx={{
                display: 'flex',
                transition: 'transform 0.3s ease-in-out',
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {cruises.map((cruise, index) => (
                <Box key={index} sx={{ minWidth: '100%' }}>
                  {renderCruiseCard(cruise, index)}
                </Box>
              ))}
            </Box>

            {/* Dots Indicator */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 1,
                mt: 2,
              }}
            >
              {cruises.map((_, index) => (
                <Box
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  sx={{
                    width: currentSlide === index ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: currentSlide === index ? '#4A90E2' : '#ccc',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </Box>
          </Box>
        ) : (
          // Desktop Grid
          <Grid container spacing={3} alignItems="stretch">
            {cruises.map((cruise, index) => (
              <Grid item xs={12} md={6} key={index}>
                {renderCruiseCard(cruise, index)}
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );
};
