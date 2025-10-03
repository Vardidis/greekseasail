'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Chip, 
  IconButton,
  CircularProgress,
  Alert,
  Button
} from '@mui/material';
import { 
  EventAvailable as EventIcon,
  AccessTime as TimeIcon,
  Euro as PriceIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  DirectionsBoat as BoatIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';

export const BookingsPage = ({ isMobile = false }) => {
  const { user, isAuthenticated, token } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchBookings = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError('');
      
      const response = await fetch('/api/bookings', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setBookings(data.bookings || []);
      } else {
        setError('Αποτυχία φόρτωσης των κρατήσεων');
      }
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setError('Σφάλμα δικτύου');
    } finally {
      if (isRefresh) {
        setRefreshing(false);
      } else {
        setLoading(false);
      }
    }
  }, [isAuthenticated, token]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth');
      return;
    }
    
    fetchBookings();
  }, [isAuthenticated, fetchBookings, router]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'success';
      case 'pending': return 'warning';
      case 'cancelled': return 'error';
      case 'completed': return 'info';
      default: return 'default';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'confirmed': return 'Επιβεβαιωμένη';
      case 'pending': return 'Εκκρεμής';
      case 'cancelled': return 'Ακυρωμένη';
      case 'completed': return 'Ολοκληρωμένη';
      default: return status;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('el-GR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('el-GR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!isAuthenticated) {
    return null; // Will redirect to auth
  }

  if (loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '50vh',
        px: '1rem'
      }}>
        <CircularProgress sx={{ color: '#4A90E2' }} />
      </Box>
    );
  }

  return (
    <Box sx={{
      py: 0,
      px: 0,
      m: 0,
      background: 'linear-gradient(135deg, #f5f6f7 0%, #fafbfc 100%)',
      minHeight: 'calc(100vh - 64px)',
    }}>
      <Box sx={{ px: '1rem', pt: '1rem' }}>
        {/* Header */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: '1rem'
        }}>
          <Typography
            variant={isMobile ? "h5" : "h3"}
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              color: '#4A90E2',
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 50%, #2E6DA4 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Οι Κρατήσεις μου
          </Typography>
          
          <IconButton 
            onClick={() => fetchBookings(true)}
            disabled={refreshing}
            sx={{ 
              color: '#4A90E2',
              '&:hover': { backgroundColor: 'rgba(74, 144, 226, 0.1)' },
              '&:disabled': { color: '#ccc' }
            }}
          >
            {refreshing ? (
              <CircularProgress size={24} sx={{ color: '#4A90E2' }} />
            ) : (
              <RefreshIcon />
            )}
          </IconButton>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: '1rem' }}>
            {error}
          </Alert>
        )}

        {refreshing && bookings.length > 0 ? (
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '50vh',
            px: '1rem'
          }}>
            <CircularProgress sx={{ color: '#4A90E2' }} />
          </Box>
        ) : bookings.length === 0 ? (
          <Box sx={{ 
            textAlign: 'center', 
            py: '2rem',
            px: 2
          }}>
            <BoatIcon sx={{ 
              fontSize: 64, 
              color: '#ccc', 
              mb: 2 
            }} />
            <Typography 
              variant="h6" 
              sx={{ 
                color: '#666', 
                mb: 2,
                fontFamily: 'Poppins, sans-serif'
              }}
            >
              Δεν έχετε κρατήσεις ακόμα
            </Typography>
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#999', 
                mb: 3,
                fontFamily: 'Poppins, sans-serif'
              }}
            >
              Κάντε την πρώτη σας κράτηση για να ξεκινήσετε την περιπέτειά σας
            </Typography>
            <Button
              variant="contained"
              onClick={() => router.push('/our-ship')}
              sx={{
                background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                borderRadius: 2,
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                px: 3,
                py: 1.5,
                boxShadow: '0 4px 16px rgba(74, 144, 226, 0.4)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.3) 100%)',
                  opacity: 0.6,
                },
                '&:hover': {
                  background: 'linear-gradient(135deg, #357ABD 0%, #2E6DA4 100%)',
                  boxShadow: '0 8px 24px rgba(74, 144, 226, 0.5)',
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease-in-out',
              }}
            >
              Κάντε Κράτηση
            </Button>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {bookings.map((booking) => (
              <Grid item xs={12} sm={6} md={4} key={booking._id}>
                <Card
                  sx={{
                    height: '100%',
                    borderRadius: 3,
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.1)',
                    border: '1px solid rgba(74, 144, 226, 0.1)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(74, 144, 226, 0.2)',
                    }
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    {/* Header with status */}
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      mb: 2
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <EventIcon sx={{ color: '#4A90E2', fontSize: 20 }} />
                        <Typography 
                          variant="h6" 
                          sx={{ 
                            fontFamily: 'Poppins, sans-serif',
                            fontWeight: 600,
                            color: '#333'
                          }}
                        >
                          Κράτηση #{booking.bookingNumber}
                        </Typography>
                      </Box>
                      <Chip
                        label={getStatusText(booking.status)}
                        color={getStatusColor(booking.status)}
                        size="small"
                        sx={{ 
                          fontFamily: 'Poppins, sans-serif',
                          fontWeight: 500
                        }}
                      />
                    </Box>

                    {/* Service info */}
                    <Box sx={{ mb: 2 }}>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: '#666',
                          fontFamily: 'Poppins, sans-serif',
                          mb: 0.5
                        }}
                      >
                        Υπηρεσία
                      </Typography>
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          fontFamily: 'Poppins, sans-serif',
                          fontWeight: 500,
                          color: '#333'
                        }}
                      >
                        {booking.service === 'daily' ? 'Ημερήσια Κρουαζιέρα' : 'Εβδομαδιαία Κρουαζιέρα'}
                        {booking.timeOfDay && (
                          <span style={{ color: '#4A90E2' }}>
                            {' '}({booking.timeOfDay === 'day' ? 'Ημέρα' : 'Βράδυ'})
                          </span>
                        )}
                      </Typography>
                    </Box>

                    {/* Date and time */}
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <CalendarIcon sx={{ color: '#4A90E2', fontSize: 16 }} />
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: '#666',
                            fontFamily: 'Poppins, sans-serif'
                          }}
                        >
                          Ημερομηνία
                        </Typography>
                      </Box>
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          fontFamily: 'Poppins, sans-serif',
                          fontWeight: 500,
                          color: '#333',
                          ml: 3
                        }}
                      >
                        {formatDate(booking.startDate)}
                        {booking.endDate && booking.endDate !== booking.startDate && (
                          <span> - {formatDate(booking.endDate)}</span>
                        )}
                      </Typography>
                    </Box>

                    {/* Price */}
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      pt: 2,
                      borderTop: '1px solid rgba(74, 144, 226, 0.1)'
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <PriceIcon sx={{ color: '#4A90E2', fontSize: 16 }} />
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            color: '#666',
                            fontFamily: 'Poppins, sans-serif'
                          }}
                        >
                          Τιμή
                        </Typography>
                      </Box>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontFamily: 'Poppins, sans-serif',
                          fontWeight: 700,
                          color: '#4A90E2'
                        }}
                      >
                        €{booking.totalPrice}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );
};
