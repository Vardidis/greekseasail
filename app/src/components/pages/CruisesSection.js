'use client';

import React from 'react';
import { Box, Typography, Grid, Divider } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { useBookingDrawer } from '../../hooks/useBookingDrawer';
import { DiagonalSplitImage } from './DiagonalSplitImage';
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
      features: ['Φαγητό & Ποτά', 'Εξοπλισμός Κολύμβησης', 'Επαγγελματικό Πλήρωμα'],
      isDiagonal: true,
    },
    {
      title: 'Εβδομαδιαία',
      description: 'Εξερευνήστε τα πιο όμορφα νησιά του Αιγαίου σε μια εβδομαδιαία περιπέτεια γεμάτη ηλιοβασιλέματα.',
      duration: '7 ημέρες',
      price: 'Από €2,100',
      features: ['Πλήρης Διατροφή', 'Όλες οι Ανέσεις', 'Πολλαπλοί Προορισμοί'],
      isDiagonal: false,
    },
  ];

  return (
    <Box sx={{ 
      py: '2rem', 
      px: isMobile ? '1rem' : '2rem',
    }}>
      {/* Section Title */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography
          variant={isMobile ? 'h5' : 'h4'}
          sx={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            color: '#555',
            mb: 1,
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
            mx: 'auto',
          }}
        >
          Επιλέξτε την ιδανική κρουαζιέρα για εσάς
        </Typography>
      </Box>

      {/* Cruise Cards */}
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Grid container spacing={isMobile ? 0 : 3} alignItems="stretch">
          {cruises.map((cruise, index) => {
            // Daily cruise - diagonal image
            if (cruise.isDiagonal) {
              return (
                <Grid item xs={12} md={6} key={index}>
                  <Box sx={{ 
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    mb: isMobile ? 3 : 0,
                  }}>
                    {/* Diagonal Split Image - Full Width */}
                    <Box sx={{ mb: 2, borderRadius: 3, overflow: 'hidden' }}>
                      <DiagonalSplitImage 
                        dayImage="/2025-05-22.webp" 
                        nightImage="/2025-05-24.jpg"
                        height={isMobile ? "250px" : "300px"}
                        isMobile={isMobile}
                      />
                    </Box>

                    {/* Title */}
                    <Typography
                      variant="h5"
                      sx={{
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: 700,
                        color: '#4A90E2',
                        mb: 2,
                      }}
                    >
                      {cruise.title}
                    </Typography>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: 'Poppins, sans-serif',
                        color: '#666',
                        lineHeight: 1.6,
                        mb: 2,
                      }}
                    >
                      {cruise.description}
                    </Typography>

                    {/* Features */}
                    <Box sx={{ mb: 2 }}>
                      {cruise.features.map((feature, i) => (
                        <Typography
                          key={i}
                          variant="body2"
                          sx={{
                            fontFamily: 'Poppins, sans-serif',
                            color: '#666',
                            mb: 0.5,
                            '&::before': {
                              content: '"• "',
                              color: '#4A90E2',
                              fontWeight: 700,
                            },
                          }}
                        >
                          {feature}
                        </Typography>
                      ))}
                    </Box>

                    {/* Learn More Link */}
                    <Box 
                      onClick={() => router.push('/our-ship')}
                      sx={{ 
                        display: 'flex', 
                        justifyContent: 'flex-end', 
                        alignItems: 'center',
                        gap: 0.5,                                             
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          gap: 1,
                        },
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: 'Poppins, sans-serif',
                          color: '#4A90E2',
                          fontWeight: 600,
                        }}
                      >
                        Μάθετε περισσότερα
                      </Typography>
                      <ArrowForward sx={{ color: '#4A90E2', fontSize: 20 }} />
                    </Box>
                  </Box>
                </Grid>
              );
            }
            
            // Weekly cruise - image version
            return (
              <React.Fragment key={index}>
                {/* Divider on mobile between cruises */}
                {isMobile && index === 1 && (
                  <Grid item xs={12}>
                    <Divider sx={{ mb: '2rem', borderColor: 'rgba(74, 144, 226, 0.2)' }} />
                  </Grid>
                )}
                
                <Grid item xs={12} md={6}>
                  <Box sx={{ 
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}>
                    {/* Image */}
                    <Box sx={{ mb: 2, borderRadius: 3, overflow: 'hidden', position: 'relative', height: isMobile ? 250 : 300 }}>
                      <Image 
                        src="/1.webp"
                        alt="Weekly cruise"
                        layout="fill"
                        objectFit="cover"
                      />
                    </Box>

                    {/* Title */}
                    <Typography
                      variant="h5"
                      sx={{
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: 700,
                        color: '#4A90E2',
                        mb: 2,
                      }}
                    >
                      {cruise.title}
                    </Typography>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: 'Poppins, sans-serif',
                        color: '#666',
                        lineHeight: 1.6,
                        mb: 2,
                      }}
                    >
                      {cruise.description}
                    </Typography>

                    {/* Features */}
                    <Box sx={{ mb: 2 }}>
                      {cruise.features.map((feature, i) => (
                        <Typography
                          key={i}
                          variant="body2"
                          sx={{
                            fontFamily: 'Poppins, sans-serif',
                            color: '#666',
                            mb: 0.5,
                            '&::before': {
                              content: '"• "',
                              color: '#4A90E2',
                              fontWeight: 700,
                            },
                          }}
                        >
                          {feature}
                        </Typography>
                      ))}
                    </Box>

                    {/* Learn More Link */}
                    <Box 
                      onClick={() => router.push('/our-ship')}
                      sx={{ 
                        display: 'flex', 
                        justifyContent: 'flex-end', 
                        alignItems: 'center',
                        gap: 0.5,                       
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          gap: 1,
                        },
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: 'Poppins, sans-serif',
                          color: '#4A90E2',
                          fontWeight: 600,
                        }}
                      >
                        Μάθετε περισσότερα
                      </Typography>
                      <ArrowForward sx={{ color: '#4A90E2', fontSize: 20 }} />
                    </Box>
                  </Box>
                </Grid>
              </React.Fragment>
            );
          })}
        </Grid>
      </Box>
    </Box>
  );
};
