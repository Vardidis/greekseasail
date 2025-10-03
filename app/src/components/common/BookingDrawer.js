'use client';

import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Grid,
  Fade
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Image from 'next/image';
import { useAuth } from '../../hooks/useAuth';
import { useBookingDrawer } from '../../hooks/useBookingDrawer';
import { useRouter } from 'next/navigation';

export const BookingDrawer = () => {
  const router = useRouter();
  const { isOpen, closeBookingDrawer } = useBookingDrawer();
  const { isAuthenticated, token } = useAuth ? useAuth() : { isAuthenticated: false, token: null };
  
  const [bookingData, setBookingData] = useState({
    service: 'daily',
    timeOfDay: '',
    startDate: '',
    endDate: '',
  });
  
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });

  const [isScrolled, setIsScrolled] = useState(false);
  const contentRef = React.useRef(null);

  React.useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        setIsScrolled(contentRef.current.scrollTop > 0);
      }
    };

    const contentElement = contentRef.current;
    if (contentElement) {
      contentElement.addEventListener('scroll', handleScroll);
      return () => contentElement.removeEventListener('scroll', handleScroll);
    }
  }, [isOpen]);

  const formatDate = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const isBetween = (dStr, startStr, endStr) => {
    if (!startStr || !endStr) return false;
    const t = new Date(dStr).getTime();
    return t > new Date(startStr).getTime() && t < new Date(endStr).getTime();
  };

  const handleServiceChange = (event) => {
    const newService = event.target.value;
    setBookingData({
      ...bookingData,
      service: newService,
      startDate: '',
      endDate: '',
      timeOfDay: newService === 'daily' ? bookingData.timeOfDay : '',
    });
  };

  const handleTimeOfDayChange = (time) => {
    setBookingData({ ...bookingData, timeOfDay: time, startDate: '', endDate: '' });
  };

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      closeBookingDrawer();
      router.push('/auth');
      return;
    }

    if (!bookingData.service) {
      alert('Παρακαλώ επιλέξτε υπηρεσία.');
      return;
    }

    if (bookingData.service === 'daily' && !bookingData.timeOfDay) {
      alert('Παρακαλώ επιλέξτε Ημέρα ή Βράδυ για την ημερήσια κρουαζιέρα.');
      return;
    }

    if (!bookingData.startDate || !bookingData.endDate) {
      alert('Παρακαλώ επιλέξτε ημερομηνία/ες.');
      return;
    }

    try {
      const headers = { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      };
      
      // Temporarily bypass Stripe - create booking directly
      const res = await fetch('/api/bookings/create', {
        method: 'POST',
        headers,
        body: JSON.stringify({ 
          service: bookingData.service, 
          startDate: bookingData.startDate, 
          endDate: bookingData.endDate,
          timeOfDay: bookingData.timeOfDay
        })
      });
      
      const data = await res.json();
      if (data.success) {
        alert(`Επιτυχής κράτηση! Αριθμός κράτησης: ${data.booking.bookingNumber}`);
        closeBookingDrawer();
        router.push('/bookings');
      } else {
        alert(data.error || 'Αποτυχία δημιουργίας κράτησης. Δοκιμάστε ξανά.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('Σφάλμα δικτύου. Δοκιμάστε ξανά.');
    }
  };

  const renderCalendar = () => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const startWeekday = (firstDay.getDay() + 6) % 7; // make Monday=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = [];
    for (let i = 0; i < startWeekday; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(new Date(year, month, d));

    const handleSelectDay = (dayDate) => {
      if (!dayDate) return;
      const sel = formatDate(dayDate);
      if (bookingData.service === 'weekly') {
        const end = new Date(dayDate);
        end.setDate(end.getDate() + 6);
        const endStr = formatDate(end);
        setBookingData({ ...bookingData, startDate: sel, endDate: endStr });
      } else {
        setBookingData({ ...bookingData, startDate: sel, endDate: sel });
      }
    };

    const monthLabel = calendarMonth.toLocaleDateString('el-GR', { month: 'long', year: 'numeric' });

    return (
      <Box sx={{ border: '1px solid rgba(74, 144, 226, 0.15)', borderRadius: 2, overflow: 'hidden', width: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 1.5, backgroundColor: '#fafbfc' }}>
          <IconButton size="small" onClick={() => setCalendarMonth(new Date(year, month - 1, 1))}>
            <ArrowBackIcon sx={{ color: '#4A90E2', fontSize: 16 }} />
          </IconButton>
          <Typography sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, color: '#4A90E2' }}>{monthLabel}</Typography>
          <IconButton size="small" onClick={() => setCalendarMonth(new Date(year, month + 1, 1))}>
            <ArrowBackIcon sx={{ color: '#4A90E2', fontSize: 16, transform: 'rotate(180deg)' }} />
          </IconButton>
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5, p: 1.5 }}>
          {['Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα', 'Κυ'].map((w) => (
            <Typography key={w} sx={{ textAlign: 'center', fontSize: '0.75rem', color: '#666', fontFamily: 'Poppins, sans-serif' }}>{w}</Typography>
          ))}
          {days.map((d, idx) => {
            const isEmpty = d === null;
            const dStr = !isEmpty ? formatDate(d) : '';
            const isStart = dStr && bookingData.startDate && dStr === bookingData.startDate;
            const isEnd = dStr && bookingData.endDate && dStr === bookingData.endDate;
            const inRange = dStr && isBetween(dStr, bookingData.startDate, bookingData.endDate);
            const selected = isStart || isEnd || inRange;
            return (
              <Box
                key={idx}
                onClick={() => handleSelectDay(d)}
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: isEmpty ? 'default' : 'pointer',
                  backgroundColor: selected ? 'rgba(74, 144, 226, 0.15)' : 'transparent',
                  color: isEmpty ? 'transparent' : selected ? '#2E6DA4' : '#333',
                  border: selected ? '1px solid rgba(74, 144, 226, 0.4)' : '1px solid transparent',
                  margin: '0 auto',
                  '&:hover': !isEmpty ? { backgroundColor: 'rgba(74, 144, 226, 0.08)' } : {},
                  userSelect: 'none',
                }}
              >
                {!isEmpty ? d.getDate() : ''}
              </Box>
            );
          })}
        </Box>
      </Box>
    );
  };

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={closeBookingDrawer}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: 380 },
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(180deg, #ffffff 0%, #f7f9fb 100%)',
        }
      }}
    >
      {/* Fixed Header */}
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        p: 2, 
        borderBottom: '1px solid rgba(0,0,0,0.06)',
        backgroundColor: '#ffffff',
        flexShrink: 0,
        boxShadow: isScrolled ? '0 4px 12px rgba(0,0,0,0.1)' : 'none',
        transition: 'box-shadow 0.3s ease',
        zIndex: 1,
      }}>
        <IconButton onClick={closeBookingDrawer} sx={{ mr: 1 }} aria-label="Πίσω">
          <ArrowBackIcon sx={{ color: '#4A90E2' }} />
        </IconButton>
        <Typography sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#4A90E2' }}>
          Κράτηση Κρουαζιέρας
        </Typography>
      </Box>

      {/* Scrollable Content */}
      <Box 
        ref={contentRef}
        sx={{ 
          flex: 1, 
          overflowY: 'auto', 
          px: 2,
          py: 2,
        }}
      >

      {/* Service Selection */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <FormLabel sx={{ fontFamily: 'Poppins, sans-serif', color: '#333', fontWeight: 700 }}>Υπηρεσία</FormLabel>
        <RadioGroup
          value={bookingData.service}
          onChange={handleServiceChange}
          sx={{ mb: 2, '& .MuiFormControlLabel-label': { color: '#333', fontFamily: 'Poppins, sans-serif' } }}
        >
          <FormControlLabel value="daily" control={<Radio />} label="Ημερήσια Κρουαζιέρα" />
          <FormControlLabel value="weekly" control={<Radio />} label="Εβδομαδιαία Κρουαζιέρα" />
        </RadioGroup>

        {bookingData.service === 'daily' && (
          <Box sx={{ mb: 1.5, opacity: 0, transform: 'translateY(4px)', animation: 'fadeInUp 300ms ease forwards' }}>
            <Grid container spacing={1}>
              {[
                { key: 'day', label: 'Ημέρα', img: '/2025-05-22.webp', duration: '5 ώρες', time: '9:30μμ – 2:30πμ', price: '450€' },
                { key: 'night', label: 'Βράδυ', img: '/2025-05-24.jpg', duration: '3 ώρες', time: 'Απόγευμα έως ηλιοβασίλεμα', price: '300€' },
              ].map((opt, i) => (
                <Grid item xs={6} key={opt.key} sx={{ display: 'flex' }}>
                <Box
                  onClick={() => handleTimeOfDayChange(opt.key)}
                  sx={{
                    position: 'relative',
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 2,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: bookingData.timeOfDay === opt.key
                      ? '2px solid #4A90E2'
                      : '1px solid rgba(74, 144, 226, 0.2)',
                    boxShadow: bookingData.timeOfDay === opt.key
                      ? '0 6px 16px rgba(74, 144, 226, 0.25)'
                      : '0 2px 8px rgba(0,0,0,0.06)',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)'
                    },
                    opacity: 0,
                    transform: 'translateY(6px)',
                    animation: 'fadeInUp 400ms ease forwards',
                    animationDelay: `${i * 80}ms`,
                    '@keyframes fadeInUp': {
                      '0%': { opacity: 0, transform: 'translateY(6px)' },
                      '100%': { opacity: 1, transform: 'translateY(0)' }
                    }
                  }}
                >
                  <Box sx={{ position: 'relative', height: 100 }}>
                    <Image src={opt.img} alt={opt.label} layout="fill" objectFit="cover" />
                  </Box>
                  <Box sx={{ p: 1 }}>
                    <Typography sx={{ color: '#222', fontFamily: 'Poppins, sans-serif', fontSize: '0.9rem', fontWeight: 700, lineHeight: 1, mb: 0.25 }}>
                      {opt.label}
                    </Typography>
                    <Typography sx={{ color: '#555', fontFamily: 'Poppins, sans-serif', fontSize: '0.75rem', lineHeight: 1.3 }}>
                      {opt.duration}
                    </Typography>
                    <Typography sx={{ color: '#666', fontFamily: 'Poppins, sans-serif', fontSize: '0.72rem', lineHeight: 1.3 }}>
                      {opt.time}
                    </Typography>
                    <Typography sx={{ color: '#4A90E2', fontFamily: 'Poppins, sans-serif', fontSize: '0.85rem', fontWeight: 700, mt: 0.5 }}>
                      {opt.price}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
              ))}
            </Grid>
          </Box>
        )}

      </FormControl>

      {/* Dates - Calendar Section (fade-in on service or day/night selection) */}
      {(bookingData.service === 'weekly' || (bookingData.service === 'daily' && bookingData.timeOfDay)) && (
        <FormControl fullWidth sx={{ mb: 2 }}>
          <FormLabel sx={{ fontFamily: 'Poppins, sans-serif', color: '#333', fontWeight: 700 }}>Ημερομηνία</FormLabel>
          <Box key={`${bookingData.service}-${bookingData.timeOfDay || ''}`} sx={{ mt: 1, opacity: 0, transform: 'translateY(4px)', animation: 'fadeInUp 300ms ease forwards' }}>
            {renderCalendar()}
            {/* Selected dates */}
            <Typography sx={{ mt: 1, fontSize: '0.85rem', color: '#333', fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
              {bookingData.service === 'weekly'
                ? (bookingData.startDate
                    ? `${new Date(bookingData.startDate).toLocaleDateString('el-GR')} ${bookingData.endDate ? '– ' + new Date(bookingData.endDate).toLocaleDateString('el-GR') : ''}`
                    : '—')
                : (bookingData.startDate ? new Date(bookingData.startDate).toLocaleDateString('el-GR') : '—')}
            </Typography>
          </Box>
        </FormControl>
      )}

      {/* Payment Method removed; handled on submit */}
      </Box>

      {/* Fixed Footer with Submit Button */}
      <Box sx={{ 
        p: 2, 
        background: 'linear-gradient(180deg, rgba(247,249,251,0.6) 0%, #f7f9fb 60%, #f7f9fb 100%)', 
        borderTop: '1px solid rgba(0,0,0,0.06)',
        flexShrink: 0,
      }}>
        <Button
          variant="contained"
          fullWidth
          sx={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 600,
            py: 1.25,
            borderRadius: 2,
            background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
          }}
          onClick={handleCheckout}
        >
          Μετάβαση σε Πληρωμή
        </Button>
      </Box>
    </Drawer>
  );
};
