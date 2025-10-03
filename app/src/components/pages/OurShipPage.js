'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Box, Typography, IconButton, Card, CardContent, Tabs, Tab, Divider, Grid, Container } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import NavigationIcon from '@mui/icons-material/Navigation';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import DirectionsBoatIcon from '@mui/icons-material/DirectionsBoat';
import UmbrellaIcon from '@mui/icons-material/Umbrella';
import SolarPowerIcon from '@mui/icons-material/SolarPower';
import HomeIcon from '@mui/icons-material/Home';
import SettingsIcon from '@mui/icons-material/Settings';
import ShowerIcon from '@mui/icons-material/Shower';
import KitchenIcon from '@mui/icons-material/Kitchen';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import MicrowaveIcon from '@mui/icons-material/Microwave';
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import BedIcon from '@mui/icons-material/Bed';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import DryCleaningIcon from '@mui/icons-material/DryCleaning';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import StorageIcon from '@mui/icons-material/Storage';
import PoolIcon from '@mui/icons-material/Pool';
import SpeakerIcon from '@mui/icons-material/Speaker';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import RateReviewIcon from '@mui/icons-material/RateReview';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import Image from 'next/image';
import { useAuth } from '../../hooks/useAuth';
import { useBookingDrawer } from '../../hooks/useBookingDrawer';

/**
 * OurShipPage Component
 * Single Responsibility: Displays ship information with photo carousel
 */
export const OurShipPage = ({ isMobile = false }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const { isAuthenticated, token } = useAuth();
  const { openBookingDrawer } = useBookingDrawer();

  // Ship photos - 1.webp to 12.webp
  const shipPhotos = [
    '/1.webp',
    '/2.webp',
    '/3.webp',
    '/4.webp',
    '/5.webp',
    '/6.webp',
    '/7.webp',
    '/8.webp',
    '/9.webp',
    '/10.webp',
    '/11.webp',
    '/12.webp',
  ];

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === shipPhotos.length - 1 ? 0 : prevIndex + 1
    );
  }, [shipPhotos.length]);

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? shipPhotos.length - 1 : prevIndex - 1
    );
  };

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextImage, 5000);
    return () => clearInterval(interval);
  }, [nextImage]);

  // Fetch reviews when Reviews tab is selected
  useEffect(() => {
    if (activeTab === 3 && reviews.length === 0) {
      fetchReviews();
    }
  }, [activeTab, reviews.length]);

  const fetchReviews = async () => {
    setReviewsLoading(true);
    try {
      const response = await fetch('/api/reviews');
      const data = await response.json();
      
      if (data.success) {
        setReviews(data.data);
      } else {
        console.error('Failed to fetch reviews:', data.error);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const tabOptions = ['Overview', 'Details', 'Amenities', 'Reviews'];

  const shipDetails = [
    { label: 'Year', value: '2012' },
    { label: 'Draught', value: '2.2 m' },
    { label: 'People', value: '10' },
    { label: 'Beam', value: '4.24 m' },
    { label: 'Berths', value: '8 + 2' },
    { label: 'Engine', value: '54 hp / 40.3 kW' },
    { label: 'Cabins', value: '4' },
    { label: 'Fuel tank', value: '200 l' },
    { label: 'Toilets', value: '2 Electric toilets' },
    { label: 'Water tank', value: '330 l' },
    { label: 'Type of mainsail', value: 'Rolling mainsail' },
    { label: 'Length', value: '13.34 m' },
  ];

  const shipAmenities = [
    { name: 'Autopilot', icon: NavigationIcon },
    { name: 'Outside GPS plotter', icon: GpsFixedIcon },
    { name: 'Bow thruster', icon: DirectionsBoatIcon },
    { name: 'Bimini', icon: UmbrellaIcon },
    { name: 'Dinghy', icon: DirectionsBoatIcon },
    { name: 'Solar panels', icon: SolarPowerIcon },
    { name: 'Teak deck', icon: HomeIcon },
    { name: 'Electric winches', icon: SettingsIcon },
    { name: 'Rolling mainsail', icon: DirectionsBoatIcon },
    { name: 'Outside shower', icon: ShowerIcon },
    { name: 'Cooker', icon: KitchenIcon },
    { name: 'Kitchen utensils', icon: RestaurantIcon },
    { name: 'Microwave', icon: MicrowaveIcon },
    { name: 'Oven', icon: LocalDiningIcon },
    { name: 'Pillows and blankets', icon: BedIcon },
    { name: 'Fridge', icon: AcUnitIcon },
    { name: 'Sink', icon: WaterDropIcon },
    { name: 'Towels', icon: DryCleaningIcon },
    { name: 'Freezer', icon: AcUnitIcon },
    { name: 'Waste tank', icon: StorageIcon },
    { name: 'Shower', icon: ShowerIcon },
    { name: 'Bathing platform', icon: PoolIcon },
    { name: 'Outside speakers', icon: SpeakerIcon },
    { name: 'Audio system', icon: MusicNoteIcon },
  ];

  return (
    <Box sx={{ 
      py: 0,
      px: 0,
      m: 0,
      background: 'linear-gradient(135deg, #f5f6f7 0%, #fafbfc 100%)',
      minHeight: 'calc(100vh - 64px)',
    }}>
      {isMobile ? (
        <>
          {/* Mobile Layout */}
          <Box sx={{ px: '1rem', pt: '1rem' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0 }}>
              <Typography               
                sx={{ 
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.7rem',
                  lineHeight: 1,
                  color: '#4A90E2',
                  textAlign: 'left',                
                  background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 50%, #2E6DA4 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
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
                    background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 50%, #2E6DA4 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'blur(8px)',
                    opacity: 0.3,
                    zIndex: -1,
                    animation: 'glow 2s ease-in-out infinite alternate',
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
                  '&:hover': {
                    transform: 'scale(1.05)',
                    transition: 'transform 0.3s ease-in-out',
                  },
                }}
              >
                Triada
              </Typography>
              
              <IconButton
                onClick={openBookingDrawer}
                sx={{
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <EventAvailableIcon sx={{ color: '#4A90E2', fontSize: 28 }} />
              </IconButton>
            </Box>

            {/* Ship Model Subtitle */}
            <Typography 
              variant="h6"
              sx={{ 
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                color: '#666',
                textAlign: 'left',
                mb: '1.25rem',
                mt: -0.6,
                fontSize: '1.05rem',
                letterSpacing: '0.5px',
                lineHeight: 1,
              }}
            >
              Jeanneau Sun Odyssey 439
            </Typography>

            {/* Carousel Container */}
            <Box sx={{ position: 'relative', mb: '1rem' }}>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: '250px',
                  borderRadius: 3,
                  overflow: 'hidden',
                  boxShadow: '0 8px 24px rgba(74, 144, 226, 0.2)',
                }}
              >
                <Image
                  src={shipPhotos[currentImageIndex]}
                  alt={`Ship photo ${currentImageIndex + 1}`}
                  layout="fill"
                  objectFit="cover"
                  priority
                />
                
                {/* Navigation Arrows */}
                <IconButton
                  onClick={prevImage}
                  sx={{
                    position: 'absolute',
                    left: 8,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    color: '#4A90E2',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    },
                    zIndex: 2,
                  }}
                >
                  <ChevronLeftIcon />
                </IconButton>
                
                <IconButton
                  onClick={nextImage}
                  sx={{
                    position: 'absolute',
                    right: 8,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    color: '#4A90E2',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    },
                    zIndex: 2,
                  }}
                >
                  <ChevronRightIcon />
                </IconButton>
              </Box>

              {/* Thumbnail Gallery */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  gap: 0,
                  mt: 2,
                }}
              >
                {shipPhotos.map((photo, index) => (
                  <Box
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    sx={{
                      position: 'relative',
                      width: '60px',
                      height: '60px',
                      borderRadius: 1,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: index === currentImageIndex ? '3px solid #4A90E2' : '2px solid transparent',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        border: '3px solid #357ABD',
                        transform: 'scale(1.05)',
                        boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)',
                      },
                    }}
                  >
                    <Image
                      src={photo}
                      alt={`Thumbnail ${index + 1}`}
                      layout="fill"
                      objectFit="cover"
                    />
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Grey Divider */}
            <Divider sx={{ mb: '1rem', borderColor: 'rgba(0, 0, 0, 0.1)' }} />

            {/* Tabs Section */}
            <Box sx={{ mb: '3rem', overflowX: 'auto' }}>
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="scrollable"
                scrollButtons="auto"
                sx={{
                  minHeight: 48,
                  '& .MuiTabs-scroller': {
                    overflow: 'auto !important',
                  },
                  '& .MuiTabs-indicator': {
                    backgroundColor: '#4A90E2',
                    height: 3,
                    borderRadius: '2px 2px 0 0',
                  },
                  '& .MuiTab-root': {
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    fontSize: isMobile ? '1rem' : '1.1rem',
                    textTransform: 'none',
                    color: '#666',
                    minHeight: 48,
                    minWidth: isMobile ? 120 : 160,
                    '&.Mui-selected': {
                      color: '#4A90E2',
                    },
                    '&:hover': {
                      color: '#4A90E2',
                      backgroundColor: 'rgba(74, 144, 226, 0.05)',
                    },
                  },
                }}
              >
                {tabOptions.map((option, index) => (
                  <Tab key={index} label={option} />
                ))}
              </Tabs>

              {/* Tab Content */}
              <Box sx={{ mt: 3 }}>
                {activeTab === 0 && (
                  <Box>
                    <Typography
                      variant={isMobile ? "body2" : "body1"}
                      sx={{
                        fontFamily: 'Poppins, sans-serif',
                        color: '#666',
                        lineHeight: 1.6,
                        mb: 3,
                      }}
                    >
                      Το Triada είναι ένα σύγχρονο πλοίο που προσφέρει άνεση και ασφάλεια 
                      σε όλες τις εκδρομές σας. Με χωρητικότητα έως 50 επιβατών, διαθέτει 
                      όλες τις σύγχρονες ανέσεις για μια άνετη διαμονή στη θάλασσα.
                    </Typography>
                    
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        height: isMobile ? '200px' : '300px',
                        borderRadius: 3,
                        overflow: 'hidden',
                        boxShadow: '0 8px 24px rgba(74, 144, 226, 0.15)',
                      }}
                    >
                      <Image
                        src="/mock.webp"
                        alt="Triada Ship Overview"
                        layout="fill"
                        objectFit="cover"
                      />
                    </Box>
                  </Box>
                )}
                {activeTab === 1 && (
                  <Grid container spacing={0.5}>
                    {shipDetails.map((detail, index) => {
                      const col = index % 2;
                      const row = Math.floor(index / 2);
                      const isAlt = (row + col) % 2 === 0;
                      const bgColor = isAlt ? '#fafbfc' : '#eef1f4';
                      return (
                        <Grid item xs={6} key={index}>
                          <Box
                            sx={{
                              p: 1,
                              backgroundColor: bgColor,
                              borderRadius: 1,
                              border: '1px solid rgba(74, 144, 226, 0.1)',
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                backgroundColor: '#e9edf2',
                                border: '1px solid rgba(74, 144, 226, 0.2)',
                              },
                            }}
                          >
                            <Typography
                              variant="body2"
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                                color: '#4A90E2',
                                mb: 0.5,
                              }}
                            >
                              {detail.label}
                            </Typography>
                            <Typography
                              variant={isMobile ? "body2" : "body1"}
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                color: '#666',
                                fontWeight: 500,
                              }}
                            >
                              {detail.value}
                            </Typography>
                          </Box>
                        </Grid>
                      );
                    })}
                  </Grid>
                )}
                {activeTab === 2 && (
                  <Grid container spacing={0.5}>
                    {shipAmenities.map((amenity, index) => {
                      const IconComponent = amenity.icon;
                      // Determine columns per row based on breakpoint (approximate)
                      const cols = isMobile ? 2 : 4;
                      const col = index % cols;
                      const row = Math.floor(index / cols);
                      const isAlt = (row + col) % 2 === 0;
                      const bgColor = isAlt ? '#fafbfc' : '#eef1f4';
                      return (
                        <Grid item xs={6} sm={4} md={3} key={index}>
                          <Box
                            sx={{
                              p: 2,
                              backgroundColor: bgColor,
                              borderRadius: 1,
                              border: '1px solid rgba(74, 144, 226, 0.1)',
                              transition: 'all 0.3s ease',
                              textAlign: 'center',
                              display: 'flex',
                              flexDirection: 'row',
                              alignItems: 'center',
                              gap: 1,
                              '&:hover': {
                                backgroundColor: '#e9edf2',
                                border: '1px solid rgba(74, 144, 226, 0.2)',
                                transform: 'translateY(-2px)',
                              },
                            }}
                          >
                            <IconComponent 
                              sx={{ 
                                color: '#4A90E2', 
                                fontSize: isMobile ? 24 : 28,
                              }} 
                            />
                            <Typography
                              variant={isMobile ? 'body2' : 'body1'}
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                color: '#4A90E2',
                                fontWeight: 500,
                                fontSize: isMobile ? '0.75rem' : '0.85rem',
                                lineHeight: 1.2,
                              }}
                            >
                              {amenity.name}
                            </Typography>
                          </Box>
                        </Grid>
                      );
                    })}
                  </Grid>
                )}
                {activeTab === 3 && (
                  <Box>                                       
                    {reviewsLoading ? (
                      <Box sx={{ textAlign: 'center', py: 2 }}>
                        <Typography
                          variant="body1"
                          sx={{
                            fontFamily: 'Poppins, sans-serif',
                            color: '#666',
                          }}
                        >
                          Φόρτωση κριτικών...
                        </Typography>
                      </Box>
                    ) : reviews.length === 0 ? (
                      <Box sx={{ textAlign: 'center' }}>
                        <RateReviewIcon 
                          sx={{ 
                            fontSize: isMobile ? 48 : 64,
                            color: '#ccc',
                            mb: 2,
                            opacity: 0.6,
                          }} 
                        />
                        <Typography
                          variant="body1"
                          sx={{
                            fontFamily: 'Poppins, sans-serif',
                            color: '#666',
                          }}
                        >
                          Δεν υπάρχουν κριτικές ακόμα. Γίνετε ο πρώτος που θα αφήσει μια κριτική!
                        </Typography>
                      </Box>
                    ) : (
                      <Grid container spacing={2}>
                        {reviews.map((review, index) => (
                          <Grid item xs={12} sm={6} key={review._id || index}>
                            <Card
                              sx={{
                                p: 3,
                                backgroundColor: 'rgba(74, 144, 226, 0.05)',
                                border: '1px solid rgba(74, 144, 226, 0.1)',
                                borderRadius: 3,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  backgroundColor: 'rgba(74, 144, 226, 0.08)',
                                  border: '1px solid rgba(74, 144, 226, 0.2)',
                                  transform: 'translateY(-2px)',
                                },
                              }}
                            >
                              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontFamily: 'Poppins, sans-serif',
                                    fontWeight: 600,
                                    color: '#4A90E2',
                                    mr: 2,
                                  }}
                                >
                                  {review.name}
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 0.5 }}>
                                  {[...Array(5)].map((_, i) => (
                                    <Typography
                                      key={i}
                                      sx={{
                                        color: i < review.rating ? '#FFD700' : '#E0E0E0',
                                        fontSize: '1.2rem',
                                      }}
                                    >
                                      ★
                                    </Typography>
                                  ))}
                                </Box>
                              </Box>
                              <Typography
                                variant={isMobile ? "body2" : "body1"}
                                sx={{
                                  fontFamily: 'Poppins, sans-serif',
                                  color: '#666',
                                  lineHeight: 1.6,
                                  fontStyle: 'italic',
                                  mb: 1,
                                }}
                              >
                                &ldquo;{review.comment}&rdquo;
                              </Typography>
                              <Typography
                                variant="caption"
                                sx={{
                                  fontFamily: 'Poppins, sans-serif',
                                  color: '#999',
                                  fontSize: '0.75rem',
                                }}
                              >
                                {new Date(review.date || review.createdAt).toLocaleDateString('el-GR')}
                              </Typography>
                            </Card>
                          </Grid>
                        ))}
                      </Grid>
                    )}
                  </Box>
                )}
              </Box>
            </Box>          
          </Box>
        </>
      ) : (
        <Container maxWidth="lg" sx={{ px: 0 }}>
          {/* Desktop Layout */}
          <Box sx={{ px: '1rem', pt: '1rem' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0 }}>
              <Typography 
                variant="h3"
                sx={{ 
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 800,
                  color: '#4A90E2',
                  textAlign: 'left',
                  background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 50%, #2E6DA4 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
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
                    background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 50%, #2E6DA4 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'blur(8px)',
                    opacity: 0.3,
                    zIndex: -1,
                    animation: 'glow 2s ease-in-out infinite alternate',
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
                  '&:hover': {
                    transform: 'scale(1.05)',
                    transition: 'transform 0.3s ease-in-out',
                  },
                }}
              >
                Triada
              </Typography>
              
              <IconButton
                onClick={() => { window.location.href = '/#book'; }}
                sx={{
                  p: 0.5,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <EventAvailableIcon sx={{ color: '#4A90E2', fontSize: 32 }} />
              </IconButton>
            </Box>

            {/* Ship Model Subtitle */}
            <Typography 
              variant="h5"
              sx={{ 
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                color: '#666',
                textAlign: 'left',
                mb: 3,
                fontSize: '1.15rem',
                letterSpacing: '0.5px',
              }}
            >
              Jeanneau Sun Odyssey 439
            </Typography>

            {/* Carousel Container */}
            <Box sx={{ position: 'relative', mb: 4 }}>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: '400px',
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: '0 12px 32px rgba(74, 144, 226, 0.2)',
                }}
              >
                <Image
                  src={shipPhotos[currentImageIndex]}
                  alt={`Ship photo ${currentImageIndex + 1}`}
                  layout="fill"
                  objectFit="cover"
                  priority
                />
                
                {/* Navigation Arrows */}
                <IconButton
                  onClick={prevImage}
                  sx={{
                    position: 'absolute',
                    left: 16,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    color: '#4A90E2',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    },
                    zIndex: 2,
                  }}
                >
                  <ChevronLeftIcon />
                </IconButton>
                
                <IconButton
                  onClick={nextImage}
                  sx={{
                    position: 'absolute',
                    right: 16,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    color: '#4A90E2',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    },
                    zIndex: 2,
                  }}
                >
                  <ChevronRightIcon />
                </IconButton>
              </Box>

              {/* Thumbnail Gallery */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  gap: 0,
                  mt: 3,
                }}
              >
                {shipPhotos.map((photo, index) => (
                  <Box
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    sx={{
                      position: 'relative',
                      width: '80px',
                      height: '80px',
                      borderRadius: 2,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: index === currentImageIndex ? '4px solid #4A90E2' : '3px solid transparent',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        border: '4px solid #357ABD',
                        transform: 'scale(1.05)',
                        boxShadow: '0 6px 16px rgba(74, 144, 226, 0.3)',
                      },
                    }}
                  >
                    <Image
                      src={photo}
                      alt={`Thumbnail ${index + 1}`}
                      layout="fill"
                      objectFit="cover"
                    />
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Grey Divider */}
            <Divider sx={{ my: 4, borderColor: 'rgba(0, 0, 0, 0.1)' }} />

            {/* Tabs Section */}
            <Box sx={{ mb: 4 }}>
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                sx={{
                  '& .MuiTabs-indicator': {
                    backgroundColor: '#4A90E2',
                    height: 3,
                    borderRadius: '2px 2px 0 0',
                  },
                  '& .MuiTab-root': {
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    fontSize: isMobile ? '1rem' : '1.1rem',
                    textTransform: 'none',
                    color: '#666',
                    minHeight: 48,
                    '&.Mui-selected': {
                      color: '#4A90E2',
                    },
                    '&:hover': {
                      color: '#4A90E2',
                      backgroundColor: 'rgba(74, 144, 226, 0.05)',
                    },
                  },
                }}
              >
                {tabOptions.map((option, index) => (
                  <Tab key={index} label={option} />
                ))}
              </Tabs>

              {/* Tab Content */}
              <Box sx={{ mt: 3 }}>
                {activeTab === 0 && (
                  <Box>
                    <Typography
                      variant={isMobile ? "body2" : "body1"}
                      sx={{
                        fontFamily: 'Poppins, sans-serif',
                        color: '#666',
                        lineHeight: 1.6,
                        mb: 3,
                      }}
                    >
                      Το Triada είναι ένα σύγχρονο πλοίο που προσφέρει άνεση και ασφάλεια 
                      σε όλες τις εκδρομές σας. Με χωρητικότητα έως 50 επιβατών, διαθέτει 
                      όλες τις σύγχρονες ανέσεις για μια άνετη διαμονή στη θάλασσα.
                    </Typography>
                    
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        height: isMobile ? '200px' : '300px',
                        borderRadius: 3,
                        overflow: 'hidden',
                        boxShadow: '0 8px 24px rgba(74, 144, 226, 0.15)',
                      }}
                    >
                      <Image
                        src="/mock.webp"
                        alt="Triada Ship Overview"
                        layout="fill"
                        objectFit="cover"
                      />
                    </Box>
                  </Box>
                )}
                {activeTab === 1 && (
                  <Grid container spacing={2}>
                    {shipDetails.map((detail, index) => {
                      const col = index % 2;
                      const row = Math.floor(index / 2);
                      const isAlt = (row + col) % 2 === 0;
                      const bgColor = isAlt ? 'rgba(74, 144, 226, 0.05)' : '#f3f4f6';
                      return (
                        <Grid item xs={6} key={index}>
                          <Box
                            sx={{
                              p: 1,
                              borderRadius: 2,
                              backgroundColor: bgColor,
                              border: '1px solid rgba(74, 144, 226, 0.1)',
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                backgroundColor: 'rgba(74, 144, 226, 0.08)',
                                border: '1px solid rgba(74, 144, 226, 0.2)',
                              },
                            }}
                          >
                            <Typography
                              variant="body2"
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                                color: '#4A90E2',
                                mb: 0.5,
                              }}
                            >
                              {detail.label}
                            </Typography>
                            <Typography
                              variant={isMobile ? 'body2' : 'body1'}
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                color: '#666',
                                fontWeight: 500,
                              }}
                            >
                              {detail.value}
                            </Typography>
                          </Box>
                        </Grid>
                      );
                    })}
                  </Grid>
                )}
                {activeTab === 2 && (
                  <Grid container spacing={2}>
                    {shipAmenities.map((amenity, index) => {
                      const IconComponent = amenity.icon;
                      return (
                        <Grid item xs={6} sm={4} md={3} key={index}>
                          <Box
                            sx={{
                              p: 2,
                              backgroundColor: 'rgba(74, 144, 226, 0.05)',
                              borderRadius: 2,
                              border: '1px solid rgba(74, 144, 226, 0.1)',
                              transition: 'all 0.3s ease',
                              textAlign: 'center',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: 1,
                              '&:hover': {
                                backgroundColor: 'rgba(74, 144, 226, 0.08)',
                                border: '1px solid rgba(74, 144, 226, 0.2)',
                                transform: 'translateY(-2px)',
                              },
                            }}
                          >
                            <IconComponent 
                              sx={{ 
                                color: '#4A90E2', 
                                fontSize: isMobile ? 24 : 28,
                              }} 
                            />
                            <Typography
                              variant={isMobile ? "body2" : "body1"}
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                color: '#4A90E2',
                                fontWeight: 500,
                                fontSize: isMobile ? '0.75rem' : '0.85rem',
                                lineHeight: 1.2,
                              }}
                            >
                              {amenity.name}
                            </Typography>
                          </Box>
                        </Grid>
                      );
                    })}
                  </Grid>
                )}
                {activeTab === 3 && (
                  <Box>
                    <Typography
                      variant={isMobile ? "h6" : "h5"}
                      sx={{
                        fontFamily: 'Poppins, sans-serif',
                        fontWeight: 600,
                        color: '#4A90E2',
                        mb: 3,
                        textAlign: 'center',
                      }}
                    >
                      Κριτικές Επιβατών
                    </Typography>
                    
                    {reviewsLoading ? (
                      <Box sx={{ textAlign: 'center', py: 4 }}>
                        <Typography
                          variant="body1"
                          sx={{
                            fontFamily: 'Poppins, sans-serif',
                            color: '#666',
                          }}
                        >
                          Φόρτωση κριτικών...
                        </Typography>
                      </Box>
                    ) : reviews.length === 0 ? (
                      <Box sx={{ textAlign: 'center', py: 4 }}>
                        <RateReviewIcon 
                          sx={{ 
                            fontSize: isMobile ? 48 : 64,
                            color: '#ccc',
                            mb: 2,
                            opacity: 0.6,
                          }} 
                        />
                        <Typography
                          variant="body1"
                          sx={{
                            fontFamily: 'Poppins, sans-serif',
                            color: '#666',
                          }}
                        >
                          Δεν υπάρχουν κριτικές ακόμα. Γίνετε ο πρώτος που θα αφήσει μια κριτική!
                        </Typography>
                      </Box>
                    ) : (
                      <Grid container spacing={2}>
                        {reviews.map((review, index) => (
                          <Grid item xs={12} sm={6} key={review._id || index}>
                            <Card
                              sx={{
                                p: 3,
                                backgroundColor: 'rgba(74, 144, 226, 0.05)',
                                border: '1px solid rgba(74, 144, 226, 0.1)',
                                borderRadius: 3,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  backgroundColor: 'rgba(74, 144, 226, 0.08)',
                                  border: '1px solid rgba(74, 144, 226, 0.2)',
                                  transform: 'translateY(-2px)',
                                },
                              }}
                            >
                              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontFamily: 'Poppins, sans-serif',
                                    fontWeight: 600,
                                    color: '#4A90E2',
                                    mr: 2,
                                  }}
                                >
                                  {review.name}
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 0.5 }}>
                                  {[...Array(5)].map((_, i) => (
                                    <Typography
                                      key={i}
                                      sx={{
                                        color: i < review.rating ? '#FFD700' : '#E0E0E0',
                                        fontSize: '1.2rem',
                                      }}
                                    >
                                      ★
                                    </Typography>
                                  ))}
                                </Box>
                              </Box>
                              <Typography
                                variant={isMobile ? "body2" : "body1"}
                                sx={{
                                  fontFamily: 'Poppins, sans-serif',
                                  color: '#666',
                                  lineHeight: 1.6,
                                  fontStyle: 'italic',
                                  mb: 1,
                                }}
                              >
                                &ldquo;{review.comment}&rdquo;
                              </Typography>
                              <Typography
                                variant="caption"
                                sx={{
                                  fontFamily: 'Poppins, sans-serif',
                                  color: '#999',
                                  fontSize: '0.75rem',
                                }}
                              >
                                {new Date(review.date || review.createdAt).toLocaleDateString('el-GR')}
                              </Typography>
                            </Card>
                          </Grid>
                        ))}
                      </Grid>
                    )}
                  </Box>
                )}
              </Box>
            </Box>           
          </Box>
        </Container>
      )}
    </Box>
  );
};
