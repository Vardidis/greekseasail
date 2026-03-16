'use client';

import React, { useState } from 'react';
import {
  Box,
  Typography,
  IconButton,
  Paper,
  Grid,
  CircularProgress,
  Tooltip,
} from '@mui/material';
import {
  ChevronLeftOutlined,
  ChevronRightOutlined,
  TodayOutlined,
  PersonOutlined,
  DirectionsBoatOutlined,
  AccessTimeOutlined,
  CalendarTodayOutlined,
  EuroOutlined,
} from '@mui/icons-material';

export const CalendarView = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Get calendar data
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startWeekday = (firstDay.getDay() + 6) % 7; // Monday = 0

  // Fetch bookings for the current month
  React.useEffect(() => {
    const fetchBookings = async () => {
      setIsLoading(true);
      try {
        const startDate = firstDay.toISOString().split('T')[0];
        const endDate = lastDay.toISOString().split('T')[0];
        
        const response = await fetch(`/api/admin/bookings?startDate=${startDate}&endDate=${endDate}`);
        const data = await response.json();
        
        if (data.success) {
          setBookings(data.bookings || []);
          console.log(`📅 Loaded ${data.bookings?.length || 0} bookings for ${startDate} to ${endDate}`);
          console.log('📋 Bookings data:', data.bookings);
        } else {
          console.error('Failed to fetch bookings:', data.error);
        }
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, [currentDate]);

  // Helper function to get bookings for a specific day
  const getBookingsForDay = (date) => {
    if (!date) return [];
    
    // Use local date string (Athens time) instead of ISO
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;
    
    return bookings.filter(booking => {
      // Parse booking dates in local timezone
      const bookingStartDate = new Date(booking.startDate);
      const bookingEndDate = new Date(booking.endDate);
      
      const bookingStart = `${bookingStartDate.getFullYear()}-${String(bookingStartDate.getMonth() + 1).padStart(2, '0')}-${String(bookingStartDate.getDate()).padStart(2, '0')}`;
      const bookingEnd = `${bookingEndDate.getFullYear()}-${String(bookingEndDate.getMonth() + 1).padStart(2, '0')}-${String(bookingEndDate.getDate()).padStart(2, '0')}`;
      
      // Check if the date falls within the booking range
      return dateStr >= bookingStart && dateStr <= bookingEnd;
    });
  };

  // Create array of days
  const days = [];
  for (let i = 0; i < startWeekday; i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(new Date(year, month, d));
  }

  // Navigation functions
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const monthLabel = currentDate.toLocaleDateString('el-GR', { 
    month: 'long', 
    year: 'numeric' 
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <Box>
      {/* Calendar Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography
          variant="h5"
          sx={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 600,
            color: 'text.primary',
          }}
        >
          Ημερολόγιο Κρατήσεων
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            onClick={goToToday}
            size="small"
            sx={{
              color: 'primary.main',
              '&:hover': {
                backgroundColor: 'primary.light',
              },
            }}
          >
            <TodayOutlined />
          </IconButton>
          <IconButton
            onClick={goToPreviousMonth}
            size="small"
            sx={{
              color: 'text.primary',
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)',
              },
            }}
          >
            <ChevronLeftOutlined />
          </IconButton>
          <Typography
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              color: 'text.primary',
              minWidth: 180,
              textAlign: 'center',
            }}
          >
            {monthLabel}
          </Typography>
          <IconButton
            onClick={goToNextMonth}
            size="small"
            sx={{
              color: 'text.primary',
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)',
              },
            }}
          >
            <ChevronRightOutlined />
          </IconButton>
        </Box>
      </Box>

      {/* Calendar Grid */}
      <Paper
        elevation={0}
        sx={{
          overflow: 'hidden',     
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'rgba(0, 0, 0, 0.08)',
        }}
      >
        {/* Weekday Headers */}
        <Grid 
          container 
          spacing={0} 
          sx={{ 
            mb: 0, 
            pb: 1.5, 
            pt: 1.5,
            backgroundColor: '#f5f5f5',
            borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
          }}
        >
          {['Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο', 'Κυριακή'].map((day, idx) => (
            <Grid 
              item 
              xs={12/7} 
              key={day}
              sx={{
                borderRight: idx < 6 ? '1px solid rgba(0, 0, 0, 0.08)' : 'none',
              }}
            >
              <Typography
                sx={{
                  textAlign: 'center',
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'text.secondary',
                  textTransform: 'uppercase',
                }}
              >
                {day.substring(0, 3)}
              </Typography>
            </Grid>
          ))}
        </Grid>

        {/* Calendar Days */}
        <Grid container spacing={0}>
          {days.map((day, idx) => {
            const isEmpty = day === null;
            const isToday = !isEmpty && day.getTime() === today.getTime();
            const isPast = !isEmpty && day < today;
            const columnIndex = idx % 7;
            const dayBookings = !isEmpty ? getBookingsForDay(day) : [];

            return (
              <Grid 
                item 
                xs={12/7} 
                key={idx}
                sx={{
                  borderRight: '1px solid rgba(0, 0, 0, 0.08)',
                  borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    paddingTop: '100%',
                    position: 'relative',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      padding: '0.5rem',
                      cursor: isEmpty ? 'default' : 'pointer',
                      backgroundColor: isToday ? 'rgba(244, 129, 78, 0.15)' : 'transparent',
                      opacity: isPast && !isToday ? 0.5 : 1,
                      transition: 'all 0.2s ease',
                      '&:hover': !isEmpty && !isToday ? {
                        backgroundColor: 'primary.light',
                      } : {},
                    }}
                  >
                  {!isEmpty && (
                    <>
                      {/* Day Number - Top Left */}
                      <Typography
                        sx={{
                          fontFamily: 'Poppins, sans-serif',
                          fontSize: '0.85rem',
                          fontWeight: isToday ? 700 : 600,
                          color: isToday ? 'primary.main' : isPast ? 'text.secondary' : 'text.primary',
                          mb: 0.5,
                        }}
                      >
                        {day.getDate()}
                      </Typography>
                      
                      {/* Real booking containers */}
                      {dayBookings.length > 0 && (
                        <Box
                          sx={{
                            width: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 0.5,
                            overflow: 'hidden',
                          }}
                        >
                          {dayBookings.slice(0, 3).map((booking, bIdx) => {
                            // Blue color scheme for all bookings
                            const colors = { 
                              bg: 'rgba(74, 144, 226, 0.15)', 
                              border: '#4A90E2', 
                              text: '#2E6DA4' 
                            };
                            
                            // Display user's name
                            const displayName = booking.user?.name || 'Χρήστης';
                            
                            // Format dates for tooltip
                            const formatDate = (date) => new Date(date).toLocaleDateString('el-GR', { 
                              day: 'numeric', 
                              month: 'long', 
                              year: 'numeric' 
                            });
                            const formatTime = (date) => new Date(date).toLocaleTimeString('el-GR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            });
                            
                            // Build tooltip content
                            const serviceType = booking.service === 'daily' ? 'Ημερήσια Κρουαζιέρα' : 'Εβδομαδιαία Κρουαζιέρα';
                            const timeInfo = booking.service === 'daily' && booking.timeSlot
                              ? `${booking.timeSlot === 'morning' ? 'Πρωί (9:30-14:30)' : 'Βράδυ (18:00-21:00)'}`
                              : '';
                            const dateRange = booking.service === 'daily'
                              ? formatDate(booking.startDate)
                              : `${formatDate(booking.startDate)} - ${formatDate(booking.endDate)}`;
                            
                            const tooltipContent = (
                              <Box sx={{ p: 1.5, minWidth: 220 }}>
                                {/* Booking Number */}
                                <Typography 
                                  sx={{ 
                                    fontWeight: 700, 
                                    fontSize: '0.9rem', 
                                    mb: 1.5,
                                    color: 'text.primary',
                                    fontFamily: 'Poppins, sans-serif',
                                  }}
                                >
                                  {booking.bookingNumber}
                                </Typography>
                                
                                {/* User */}
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                  <PersonOutlined sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                  <Typography sx={{ fontSize: '0.8rem', color: 'text.primary', fontFamily: 'Poppins, sans-serif' }}>
                                    {displayName}
                                  </Typography>
                                </Box>
                                
                                {/* Service Type */}
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                  <DirectionsBoatOutlined sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                  <Typography sx={{ fontSize: '0.8rem', color: 'text.primary', fontFamily: 'Poppins, sans-serif' }}>
                                    {serviceType}
                                  </Typography>
                                </Box>
                                
                                {/* Time Info */}
                                {timeInfo && (
                                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <AccessTimeOutlined sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                    <Typography sx={{ fontSize: '0.8rem', color: 'text.primary', fontFamily: 'Poppins, sans-serif' }}>
                                      {timeInfo}
                                    </Typography>
                                  </Box>
                                )}
                                
                                {/* Date Range */}
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                  <CalendarTodayOutlined sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                  <Typography sx={{ fontSize: '0.8rem', color: 'text.primary', fontFamily: 'Poppins, sans-serif' }}>
                                    {dateRange}
                                  </Typography>
                                </Box>
                                
                                {/* Price */}
                                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1.5, pt: 1.5, borderTop: '1px solid rgba(0, 0, 0, 0.08)' }}>
                                  <EuroOutlined sx={{ fontSize: 18, mr: 1, color: 'primary.main' }} />
                                  <Typography sx={{ fontSize: '0.85rem', fontWeight: 700, color: 'primary.main', fontFamily: 'Poppins, sans-serif' }}>
                                    €{booking.price}
                                  </Typography>
                                </Box>
                              </Box>
                            );
                            
                            return (
                              <Tooltip
                                key={bIdx}
                                title={tooltipContent}
                                arrow
                                placement="top"
                                enterDelay={300}
                                componentsProps={{
                                  tooltip: {
                                    sx: {
                                      backgroundColor: '#ffffff',
                                      color: 'text.primary',
                                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
                                      borderRadius: 3,
                                      border: '1px solid rgba(0, 0, 0, 0.08)',
                                      fontFamily: 'Poppins, sans-serif',
                                      p: 0,
                                    },
                                  },
                                  arrow: {
                                    sx: {
                                      color: '#ffffff',
                                      '&::before': {
                                        border: '1px solid rgba(0, 0, 0, 0.08)',
                                      },
                                    },
                                  },
                                }}
                              >
                                <Box
                                  sx={{
                                    backgroundColor: colors.bg,
                                    borderLeft: `3px solid ${colors.border}`,
                                    borderRadius: 1.5,
                                    px: 0.75,
                                    py: 0.5,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    '&:hover': {
                                      backgroundColor: 'rgba(74, 144, 226, 0.25)',
                                      transform: 'translateX(2px)',
                                    },
                                  }}
                                >
                                  <Typography
                                    sx={{
                                      fontFamily: 'Poppins, sans-serif',
                                      fontSize: '0.75rem',
                                      fontWeight: 600,
                                      color: colors.text,
                                      lineHeight: 1.3,
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                      whiteSpace: 'nowrap',
                                    }}
                                  >
                                    {displayName}
                                  </Typography>
                                </Box>
                              </Tooltip>
                            );
                          })}
                          
                          {/* Show "+N more" if there are more than 3 bookings */}
                          {dayBookings.length > 3 && (
                            <Typography
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontSize: '0.6rem',
                                fontWeight: 500,
                                color: 'text.secondary',
                                mt: 0.25,
                              }}
                            >
                              +{dayBookings.length - 3} ακόμα
                            </Typography>
                          )}
                        </Box>
                      )}
                    </>
                  )}
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Paper>
    </Box>
  );
};

