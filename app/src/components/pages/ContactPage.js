'use client';

import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Grid, 
  Card, 
  CardContent,
  Alert,
  CircularProgress
} from '@mui/material';
import { 
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Send as SendIcon
} from '@mui/icons-material';

export const ContactPage = ({ isMobile = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setError('Παρακαλώ συμπληρώστε όλα τα απαραίτητα πεδία');
      setLoading(false);
      return;
    }

    // Simulate form submission
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <EmailIcon sx={{ fontSize: 28 }} />,
      title: 'Email',
      content: 'info@triada.gr',
      href: 'mailto:info@triada.gr'
    },
    {
      icon: <PhoneIcon sx={{ fontSize: 28 }} />,
      title: 'Τηλέφωνο',
      content: '+30 123 456 7890',
      href: 'tel:+301234567890'
    },
    {
      icon: <LocationIcon sx={{ fontSize: 28 }} />,
      title: 'Τοποθεσία',
      content: 'Μαρίνα Αλίμου, Αθήνα',
      href: null
    }
  ];

  return (
    <Box sx={{
      py: 0,
      px: 0,
      m: 0,
      background: 'linear-gradient(135deg, #f5f6f7 0%, #fafbfc 100%)',
      minHeight: 'calc(100vh - 64px)',
    }}>
      <Box sx={{ px: '1rem', pt: '1rem', pb: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography
            variant={isMobile ? "h4" : "h3"}
            sx={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 800,
              color: '#4A90E2',
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 50%, #2E6DA4 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
            }}
          >
            Επικοινωνήστε μαζί μας
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: 'Poppins, sans-serif',
              color: '#666',
              maxWidth: 600,
              mx: 'auto'
            }}
          >
            Έχετε κάποια ερώτηση; Θα χαρούμε να ακούσουμε από εσάς!
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Contact Info Cards */}
          {contactInfo.map((info, index) => (
            <Grid item xs={12} sm={4} key={index}>
              <Card
                component={info.href ? 'a' : 'div'}
                href={info.href || undefined}
                sx={{
                  height: '100%',
                  borderRadius: 3,
                  boxShadow: '0 4px 12px rgba(74, 144, 226, 0.1)',
                  border: '1px solid rgba(74, 144, 226, 0.1)',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                  cursor: info.href ? 'pointer' : 'default',
                  '&:hover': info.href ? {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(74, 144, 226, 0.2)',
                  } : {},
                }}
              >
                <CardContent sx={{ 
                  textAlign: 'center', 
                  py: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1
                }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 56,
                      height: 56,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(74, 144, 226, 0.1)',
                      color: '#4A90E2',
                      mb: 1,
                    }}
                  >
                    {info.icon}
                  </Box>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 600,
                      color: '#333',
                      mb: 0.5
                    }}
                  >
                    {info.title}
                  </Typography>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      fontFamily: 'Poppins, sans-serif',
                      color: '#4A90E2',
                      fontWeight: 500
                    }}
                  >
                    {info.content}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}

          {/* Contact Form */}
          <Grid item xs={12}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: '0 4px 12px rgba(74, 144, 226, 0.1)',
                border: '1px solid rgba(74, 144, 226, 0.1)',
                mt: 2
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 700,
                    color: '#333',
                    mb: 3,
                    textAlign: 'center'
                  }}
                >
                  Στείλτε μας ένα μήνυμα
                </Typography>

                {success && (
                  <Alert severity="success" sx={{ mb: 3 }}>
                    Το μήνυμά σας εστάλη επιτυχώς! Θα επικοινωνήσουμε σύντομα μαζί σας.
                  </Alert>
                )}

                {error && (
                  <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                  </Alert>
                )}

                <form onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Όνομα"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            fontFamily: 'Poppins, sans-serif',
                            '&:hover fieldset': {
                              borderColor: '#4A90E2',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#4A90E2',
                            },
                          },
                          '& .MuiInputLabel-root': {
                            fontFamily: 'Poppins, sans-serif',
                            '&.Mui-focused': {
                              color: '#4A90E2',
                            },
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            fontFamily: 'Poppins, sans-serif',
                            '&:hover fieldset': {
                              borderColor: '#4A90E2',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#4A90E2',
                            },
                          },
                          '& .MuiInputLabel-root': {
                            fontFamily: 'Poppins, sans-serif',
                            '&.Mui-focused': {
                              color: '#4A90E2',
                            },
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Τηλέφωνο (προαιρετικό)"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            fontFamily: 'Poppins, sans-serif',
                            '&:hover fieldset': {
                              borderColor: '#4A90E2',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#4A90E2',
                            },
                          },
                          '& .MuiInputLabel-root': {
                            fontFamily: 'Poppins, sans-serif',
                            '&.Mui-focused': {
                              color: '#4A90E2',
                            },
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Μήνυμα"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        multiline
                        rows={6}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            fontFamily: 'Poppins, sans-serif',
                            '&:hover fieldset': {
                              borderColor: '#4A90E2',
                            },
                            '&.Mui-focused fieldset': {
                              borderColor: '#4A90E2',
                            },
                          },
                          '& .MuiInputLabel-root': {
                            fontFamily: 'Poppins, sans-serif',
                            '&.Mui-focused': {
                              color: '#4A90E2',
                            },
                          },
                        }}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        disabled={loading}
                        startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
                        sx={{
                          fontFamily: 'Poppins, sans-serif',
                          fontWeight: 600,
                          py: 1.5,
                          borderRadius: 2,
                          textTransform: 'none',
                          fontSize: '1rem',
                          background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                          boxShadow: '0 4px 16px rgba(74, 144, 226, 0.3)',
                          transition: 'all 0.3s ease-in-out',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #357ABD 0%, #2E6DA4 100%)',
                            boxShadow: '0 8px 24px rgba(74, 144, 226, 0.4)',
                            transform: 'translateY(-2px)',
                          },
                          '&:disabled': {
                            background: '#ccc',
                          },
                        }}
                      >
                        {loading ? 'Αποστολή...' : 'Αποστολή Μηνύματος'}
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};
