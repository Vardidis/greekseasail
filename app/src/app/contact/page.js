'use client';

import React, { useState } from 'react';
import { Box, Typography, Link, TextField, Button, Grid, Divider, Dialog, DialogTitle, DialogContent, DialogActions, Container } from '@mui/material';
import { Email, Phone, LocationOn, Send, CheckCircleOutline, ErrorOutline } from '@mui/icons-material';
import { useDeviceDetection } from '../../utils/deviceDetection';
import { MobileAppLayout, DesktopAppLayout } from '../../components/layouts/AppLayout';

export default function ContactPage() {
  const { isMobile } = useDeviceDetection();
  const [successOpen, setSuccessOpen] = useState(false);
  const [errorOpen, setErrorOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const content = (
    <>
      <Box sx={{ px: '1rem', mb: isMobile ? 2 : 3, textAlign: 'center' }}>
          <Typography
            variant={isMobile ? 'h5' : 'h4'}
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 1px 1px rgba(0,0,0,0.04)',
            }}
          >
            Επικοινωνία
          </Typography>
        </Box>

        {/* Contact Form inside Container */}
        <Container maxWidth="md" sx={{ px: isMobile ? '1rem' : 0, mb: isMobile ? 3 : 4 }}>
          <Box sx={{
            backgroundColor: 'white',
            borderRadius: 3,
            border: '1px solid rgba(74, 144, 226, 0.12)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
            p: { xs: 2, sm: 3 },
          }}>
          <Box
            component="form"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const data = new FormData(form);
              const payload = Object.fromEntries(data.entries());
              try {
                setIsSubmitting(true);
                const res = await fetch('/api/contacts', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(payload),
                });
                if (!res.ok) throw new Error('Request failed');
                setSuccessOpen(true);
                form.reset();
              } catch (err) {
                console.error(err);
                setErrorOpen(true);
              } finally {
                setIsSubmitting(false);
              }
            }}
            sx={{
              mx: 'auto',
              width: '100%',
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
              gap: 2,
              justifyItems: 'stretch',
            }}
            >
            <TextField name="name" label="Όνομα" placeholder="John Doe" required fullWidth variant="outlined" />
            <TextField type="email" name="email" label="Email" placeholder="example@gmail.com" required fullWidth variant="outlined" />
            <TextField name="phone" label="Τηλέφωνο" placeholder="+30 6973804621" required fullWidth variant="outlined" sx={{ gridColumn: { xs: '1', md: 'span 2' } }} />
            <TextField name="message" label="Μήνυμα" placeholder="Γράψτε το μήνυμά σας εδώ..." required fullWidth multiline minRows={5} variant="outlined" sx={{ gridColumn: { xs: '1', md: 'span 2' } }} />
            <Box sx={{ gridColumn: { xs: '1', md: 'span 2' }, width: '100%' }}>
              <Button 
                type="submit" 
                variant="contained" 
                fullWidth
                sx={{ 
                  borderRadius: 2, 
                  py: 1.25,
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                  boxShadow: '0 8px 20px rgba(74, 144, 226, 0.35)',
                  textTransform: 'none',
                  fontWeight: 600,
                  justifyContent: 'center',
                  pointerEvents: isSubmitting ? 'none' : 'auto',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-50%',
                    width: '50%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
                    transform: 'skewX(-20deg)',
                    transition: 'left 0.6s ease',
                  },
                  '&:hover': {
                    boxShadow: '0 10px 24px rgba(74, 144, 226, 0.45)',
                    filter: 'brightness(1.03)',
                    '&::before': { left: '120%' },
                  },
                  '&:focus': { outline: 'none' },
                  '@keyframes blink': {
                    '0%, 80%, 100%': { opacity: 0 },
                    '40%': { opacity: 1 }, 
                  },
                }}
                endIcon={!isSubmitting ? <Send fontSize="small" /> : null}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
                    <Box component="span">Αποστολή</Box>
                    <Box sx={{ display: 'inline-flex', gap: 0.5 }}>
                      <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'white', animation: 'blink 1.4s infinite both', animationDelay: '0s' }} />
                      <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'white', animation: 'blink 1.4s infinite both', animationDelay: '0.2s' }} />
                      <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'white', animation: 'blink 1.4s infinite both', animationDelay: '0.4s' }} />
                    </Box>
                  </Box>
                ) : (
                  'Αποστολή'
                )}
              </Button>
            </Box>
            </Box>
          </Box>
        </Container>

        {/* Divider below form */}
        <Divider sx={{ my: 3, mx: '1rem', borderColor: 'rgba(74, 144, 226, 0.2)' }} />

        {/* Success Dialog */}
        <Dialog 
          open={successOpen} 
          onClose={() => setSuccessOpen(false)} 
          fullWidth 
          maxWidth="xs"
          sx={{ '& .MuiPaper-root': { borderRadius: 3, p: 1.5 } }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', pt: 1 }}>
            <Box sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'rgba(74, 144, 226, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 0
            }}>
              <CheckCircleOutline sx={{ color: '#4A90E2', fontSize: 40 }} />
            </Box>
          </Box>
          <DialogTitle 
            sx={{ 
              fontFamily: 'Poppins, sans-serif', 
              fontWeight: 700,
              lineHeight: 1.2,
              textAlign: 'center',
              fontSize: { xs: '1.45rem', sm: '1.6rem' },
              pb: 0,
              mb: 2,
              mt: -1.5,
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Ευχαριστούμε για την επικοινωνία
          </DialogTitle>
          <DialogContent sx={{ textAlign: 'center', pt: 1 }}>
            <Typography sx={{ fontFamily: 'Poppins, sans-serif', color: '#555', fontSize: { xs: '1rem', sm: '1.05rem' } }}>
              Λάβαμε το μήνυμά σας και θα επικοινωνήσουμε μαζί σας το συντομότερο.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button 
              onClick={() => setSuccessOpen(false)} 
              variant="contained" 
              sx={{ 
                borderRadius: 2,
                px: 2.5,
                py: 0.75,
                textTransform: 'none',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                boxShadow: '0 8px 20px rgba(74, 144, 226, 0.35)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: '-50%',
                  width: '50%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
                  transform: 'skewX(-20deg)',
                  transition: 'left 0.6s ease',
                },
                '&:hover': { boxShadow: '0 10px 24px rgba(74, 144, 226, 0.45)', filter: 'brightness(1.03)', '&::before': { left: '120%' } }
              }}
            >
              OK
            </Button>
          </DialogActions>
        </Dialog>

        {/* Error Dialog */}
        <Dialog 
          open={errorOpen} 
          onClose={() => setErrorOpen(false)} 
          fullWidth 
          maxWidth="xs"
          sx={{ '& .MuiPaper-root': { borderRadius: 3, p: 1.5 } }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', pt: 1 }}>
            <Box sx={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: 'rgba(211, 47, 47, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 0.25
            }}>
              <ErrorOutline sx={{ color: '#d32f2f', fontSize: 40 }} />
            </Box>
          </Box>
          <DialogTitle 
            sx={{ 
              fontFamily: 'Poppins, sans-serif', 
              fontWeight: 700,
              lineHeight: 1.2,
              textAlign: 'center',
              fontSize: { xs: '1.45rem', sm: '1.6rem' },
              pb: 0,
              mb: 0.75,
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Κάτι πήγε στραβά
          </DialogTitle>
          <DialogContent sx={{ textAlign: 'center', pt: 1 }}>
            <Typography sx={{ fontFamily: 'Poppins, sans-serif', color: '#555', fontSize: { xs: '1rem', sm: '1.05rem' } }}>
              Παρουσιάστηκε σφάλμα κατά την αποστολή. Δοκιμάστε ξανά αργότερα.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button 
              onClick={() => setErrorOpen(false)} 
              variant="contained" 
              sx={{ 
                borderRadius: 2,
                px: 2.5,
                py: 0.75,
                textTransform: 'none',
                fontWeight: 600,
                background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                boxShadow: '0 8px 20px rgba(74, 144, 226, 0.35)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: '-50%',
                  width: '50%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
                  transform: 'skewX(-20deg)',
                  transition: 'left 0.6s ease',
                },
                '&:hover': { boxShadow: '0 10px 24px rgba(74, 144, 226, 0.45)', filter: 'brightness(1.03)', '&::before': { left: '120%' } }
              }}
            >
              OK
            </Button>
          </DialogActions>
        </Dialog>

        {/* Icon boxes with contact info at bottom */}
        <Box sx={{ px: '1rem', mt: isMobile ? 3 : 4 }}>
          <Grid container spacing={2} alignItems="stretch">
            <Grid item xs={4} sm={4} md={4}>
              <Box component="a" href="mailto:info@triada.gr" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, p: 1.5, borderRadius: 2, border: '1px solid rgba(74, 144, 226, 0.15)', backgroundColor: 'rgba(74, 144, 226, 0.05)', color: 'inherit', textDecoration: 'none', textAlign: 'center', height: '100%' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'primary.main', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Email fontSize="small" />
                </Box>
                <Box>
                  <Typography sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, color: 'text.primary' }}>Email</Typography>
                  <Typography sx={{ fontFamily: 'Poppins, sans-serif', color: 'text.secondary' }}>info@triada.gr</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={4} sm={4} md={4}>
              <Box component="a" href="tel:+306973804621" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, p: 1.5, borderRadius: 2, border: '1px solid rgba(74, 144, 226, 0.15)', backgroundColor: 'rgba(74, 144, 226, 0.05)', color: 'inherit', textDecoration: 'none', textAlign: 'center', height: '100%' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'primary.main', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone fontSize="small" />
                </Box>
                <Box>
                  <Typography sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, color: 'text.primary' }}>Τηλέφωνο</Typography>
                  <Typography sx={{ fontFamily: 'Poppins, sans-serif', color: 'text.secondary' }}>+30 6973804621</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={4} sm={4} md={4}>
              <Box component="a" href="https://www.google.com/maps?q=Themistokli%20Sofouli%20112,%20Kalamaria%20551%2031" target="_blank" rel="noopener noreferrer" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, p: 1.5, borderRadius: 2, border: '1px solid rgba(74, 144, 226, 0.15)', backgroundColor: 'rgba(74, 144, 226, 0.05)', color: 'inherit', textDecoration: 'none', textAlign: 'center', height: '100%' }}>
                <Box sx={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'primary.main', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <LocationOn fontSize="small" />
                </Box>
                <Box>
                  <Typography sx={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, color: 'text.primary' }}>Διεύθυνση</Typography>
                  <Typography sx={{ fontFamily: 'Poppins, sans-serif', color: 'text.secondary' }}>Themistokli Sofouli 112, Kalamaria 551 31</Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
    </>
  );

  if (isMobile) {
    return (
      <MobileAppLayout>
        <Box sx={{ backgroundColor: '#eceff3', minHeight: '100vh', py: 2 }}>
          {content}
        </Box>
      </MobileAppLayout>
    );
  }

  return (
    <DesktopAppLayout>
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#eceff3' }}>
        {content}
      </Box>
    </DesktopAppLayout>
  );
}
