'use client';

import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Divider,
  IconButton,
  InputAdornment,
  Alert,
  Menu,
  MenuItem,
  ListSubheader
} from '@mui/material';
import { 
  Visibility, 
  VisibilityOff, 
  Email, 
  Lock,
  Google,
  ArrowBack,
  Phone,
  KeyboardArrowDown,
  Search
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import { GoogleSignInScript } from '../common/GoogleSignInScript';

export const AuthPage = ({ isMobile = false }) => {
  const router = useRouter();
  const { signUp, signIn, signInWithGoogle } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState('+30');
  const [countryMenuAnchor, setCountryMenuAnchor] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const countryCodes = [
    // Europe
    { code: '+376', country: 'Andorra', flag: '🇦🇩' },
    { code: '+43', country: 'Austria', flag: '🇦🇹' },
    { code: '+32', country: 'Belgium', flag: '🇧🇪' },
    { code: '+359', country: 'Bulgaria', flag: '🇧🇬' },
    { code: '+385', country: 'Croatia', flag: '🇭🇷' },
    { code: '+357', country: 'Cyprus', flag: '🇨🇾' },
    { code: '+420', country: 'Czech Republic', flag: '🇨🇿' },
    { code: '+45', country: 'Denmark', flag: '🇩🇰' },
    { code: '+372', country: 'Estonia', flag: '🇪🇪' },
    { code: '+358', country: 'Finland', flag: '🇫🇮' },
    { code: '+33', country: 'France', flag: '🇫🇷' },
    { code: '+49', country: 'Germany', flag: '🇩🇪' },
    { code: '+30', country: 'Greece', flag: '🇬🇷' },
    { code: '+36', country: 'Hungary', flag: '🇭🇺' },
    { code: '+354', country: 'Iceland', flag: '🇮🇸' },
    { code: '+353', country: 'Ireland', flag: '🇮🇪' },
    { code: '+39', country: 'Italy', flag: '🇮🇹' },
    { code: '+371', country: 'Latvia', flag: '🇱🇻' },
    { code: '+423', country: 'Liechtenstein', flag: '🇱🇮' },
    { code: '+370', country: 'Lithuania', flag: '🇱🇹' },
    { code: '+352', country: 'Luxembourg', flag: '🇱🇺' },
    { code: '+356', country: 'Malta', flag: '🇲🇹' },
    { code: '+377', country: 'Monaco', flag: '🇲🇨' },
    { code: '+31', country: 'Netherlands', flag: '🇳🇱' },
    { code: '+47', country: 'Norway', flag: '🇳🇴' },
    { code: '+48', country: 'Poland', flag: '🇵🇱' },
    { code: '+351', country: 'Portugal', flag: '🇵🇹' },
    { code: '+40', country: 'Romania', flag: '🇷🇴' },
    { code: '+378', country: 'San Marino', flag: '🇸🇲' },
    { code: '+421', country: 'Slovakia', flag: '🇸🇰' },
    { code: '+386', country: 'Slovenia', flag: '🇸🇮' },
    { code: '+34', country: 'Spain', flag: '🇪🇸' },
    { code: '+46', country: 'Sweden', flag: '🇸🇪' },
    { code: '+41', country: 'Switzerland', flag: '🇨🇭' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
    { code: '+39', country: 'Vatican City', flag: '🇻🇦' },
    
    // Asia
    { code: '+93', country: 'Afghanistan', flag: '🇦🇫' },
    { code: '+880', country: 'Bangladesh', flag: '🇧🇩' },
    { code: '+975', country: 'Bhutan', flag: '🇧🇹' },
    { code: '+673', country: 'Brunei', flag: '🇧🇳' },
    { code: '+855', country: 'Cambodia', flag: '🇰🇭' },
    { code: '+86', country: 'China', flag: '🇨🇳' },
    { code: '+357', country: 'Cyprus', flag: '🇨🇾' },
    { code: '+62', country: 'Indonesia', flag: '🇮🇩' },
    { code: '+98', country: 'Iran', flag: '🇮🇷' },
    { code: '+964', country: 'Iraq', flag: '🇮🇶' },
    { code: '+972', country: 'Israel', flag: '🇮🇱' },
    { code: '+81', country: 'Japan', flag: '🇯🇵' },
    { code: '+962', country: 'Jordan', flag: '🇯🇴' },
    { code: '+7', country: 'Kazakhstan', flag: '🇰🇿' },
    { code: '+965', country: 'Kuwait', flag: '🇰🇼' },
    { code: '+996', country: 'Kyrgyzstan', flag: '🇰🇬' },
    { code: '+856', country: 'Laos', flag: '🇱🇦' },
    { code: '+961', country: 'Lebanon', flag: '🇱🇧' },
    { code: '+60', country: 'Malaysia', flag: '🇲🇾' },
    { code: '+960', country: 'Maldives', flag: '🇲🇻' },
    { code: '+976', country: 'Mongolia', flag: '🇲🇳' },
    { code: '+95', country: 'Myanmar', flag: '🇲🇲' },
    { code: '+977', country: 'Nepal', flag: '🇳🇵' },
    { code: '+850', country: 'North Korea', flag: '🇰🇵' },
    { code: '+968', country: 'Oman', flag: '🇴🇲' },
    { code: '+92', country: 'Pakistan', flag: '🇵🇰' },
    { code: '+970', country: 'Palestine', flag: '🇵🇸' },
    { code: '+63', country: 'Philippines', flag: '🇵🇭' },
    { code: '+974', country: 'Qatar', flag: '🇶🇦' },
    { code: '+966', country: 'Saudi Arabia', flag: '🇸🇦' },
    { code: '+65', country: 'Singapore', flag: '🇸🇬' },
    { code: '+82', country: 'South Korea', flag: '🇰🇷' },
    { code: '+94', country: 'Sri Lanka', flag: '🇱🇰' },
    { code: '+963', country: 'Syria', flag: '🇸🇾' },
    { code: '+886', country: 'Taiwan', flag: '🇹🇼' },
    { code: '+992', country: 'Tajikistan', flag: '🇹🇯' },
    { code: '+66', country: 'Thailand', flag: '🇹🇭' },
    { code: '+90', country: 'Turkey', flag: '🇹🇷' },
    { code: '+993', country: 'Turkmenistan', flag: '🇹🇲' },
    { code: '+971', country: 'UAE', flag: '🇦🇪' },
    { code: '+998', country: 'Uzbekistan', flag: '🇺🇿' },
    { code: '+84', country: 'Vietnam', flag: '🇻🇳' },
    { code: '+967', country: 'Yemen', flag: '🇾🇪' },
    
    // Africa
    { code: '+213', country: 'Algeria', flag: '🇩🇿' },
    { code: '+244', country: 'Angola', flag: '🇦🇴' },
    { code: '+229', country: 'Benin', flag: '🇧🇯' },
    { code: '+267', country: 'Botswana', flag: '🇧🇼' },
    { code: '+226', country: 'Burkina Faso', flag: '🇧🇫' },
    { code: '+257', country: 'Burundi', flag: '🇧🇮' },
    { code: '+237', country: 'Cameroon', flag: '🇨🇲' },
    { code: '+238', country: 'Cape Verde', flag: '🇨🇻' },
    { code: '+236', country: 'Central African Republic', flag: '🇨🇫' },
    { code: '+235', country: 'Chad', flag: '🇹🇩' },
    { code: '+269', country: 'Comoros', flag: '🇰🇲' },
    { code: '+242', country: 'Congo', flag: '🇨🇬' },
    { code: '+243', country: 'DR Congo', flag: '🇨🇩' },
    { code: '+253', country: 'Djibouti', flag: '🇩🇯' },
    { code: '+20', country: 'Egypt', flag: '🇪🇬' },
    { code: '+240', country: 'Equatorial Guinea', flag: '🇬🇶' },
    { code: '+291', country: 'Eritrea', flag: '🇪🇷' },
    { code: '+268', country: 'Eswatini', flag: '🇸🇿' },
    { code: '+251', country: 'Ethiopia', flag: '🇪🇹' },
    { code: '+241', country: 'Gabon', flag: '🇬🇦' },
    { code: '+220', country: 'Gambia', flag: '🇬🇲' },
    { code: '+233', country: 'Ghana', flag: '🇬🇭' },
    { code: '+224', country: 'Guinea', flag: '🇬🇳' },
    { code: '+245', country: 'Guinea-Bissau', flag: '🇬🇼' },
    { code: '+225', country: 'Ivory Coast', flag: '🇨🇮' },
    { code: '+254', country: 'Kenya', flag: '🇰🇪' },
    { code: '+266', country: 'Lesotho', flag: '🇱🇸' },
    { code: '+231', country: 'Liberia', flag: '🇱🇷' },
    { code: '+218', country: 'Libya', flag: '🇱🇾' },
    { code: '+261', country: 'Madagascar', flag: '🇲🇬' },
    { code: '+265', country: 'Malawi', flag: '🇲🇼' },
    { code: '+223', country: 'Mali', flag: '🇲🇱' },
    { code: '+222', country: 'Mauritania', flag: '🇲🇷' },
    { code: '+230', country: 'Mauritius', flag: '🇲🇺' },
    { code: '+212', country: 'Morocco', flag: '🇲🇦' },
    { code: '+258', country: 'Mozambique', flag: '🇲🇿' },
    { code: '+264', country: 'Namibia', flag: '🇳🇦' },
    { code: '+227', country: 'Niger', flag: '🇳🇪' },
    { code: '+234', country: 'Nigeria', flag: '🇳🇬' },
    { code: '+250', country: 'Rwanda', flag: '🇷🇼' },
    { code: '+239', country: 'São Tomé and Príncipe', flag: '🇸🇹' },
    { code: '+221', country: 'Senegal', flag: '🇸🇳' },
    { code: '+248', country: 'Seychelles', flag: '🇸🇨' },
    { code: '+232', country: 'Sierra Leone', flag: '🇸🇱' },
    { code: '+252', country: 'Somalia', flag: '🇸🇴' },
    { code: '+27', country: 'South Africa', flag: '🇿🇦' },
    { code: '+211', country: 'South Sudan', flag: '🇸🇸' },
    { code: '+249', country: 'Sudan', flag: '🇸🇩' },
    { code: '+255', country: 'Tanzania', flag: '🇹🇿' },
    { code: '+228', country: 'Togo', flag: '🇹🇬' },
    { code: '+216', country: 'Tunisia', flag: '🇹🇳' },
    { code: '+256', country: 'Uganda', flag: '🇺🇬' },
    { code: '+260', country: 'Zambia', flag: '🇿🇲' },
    { code: '+263', country: 'Zimbabwe', flag: '🇿🇼' },
    
    // Americas
    { code: '+1', country: 'USA', flag: '🇺🇸' },
    { code: '+1', country: 'Canada', flag: '🇨🇦' },
    { code: '+52', country: 'Mexico', flag: '🇲🇽' },
    { code: '+54', country: 'Argentina', flag: '🇦🇷' },
    { code: '+55', country: 'Brazil', flag: '🇧🇷' },
    { code: '+56', country: 'Chile', flag: '🇨🇱' },
    { code: '+57', country: 'Colombia', flag: '🇨🇴' },
    { code: '+506', country: 'Costa Rica', flag: '🇨🇷' },
    { code: '+53', country: 'Cuba', flag: '🇨🇺' },
    { code: '+593', country: 'Ecuador', flag: '🇪🇨' },
    { code: '+503', country: 'El Salvador', flag: '🇸🇻' },
    { code: '+502', country: 'Guatemala', flag: '🇬🇹' },
    { code: '+504', country: 'Honduras', flag: '🇭🇳' },
    { code: '+1876', country: 'Jamaica', flag: '🇯🇲' },
    { code: '+505', country: 'Nicaragua', flag: '🇳🇮' },
    { code: '+507', country: 'Panama', flag: '🇵🇦' },
    { code: '+51', country: 'Peru', flag: '🇵🇪' },
    { code: '+1', country: 'Puerto Rico', flag: '🇵🇷' },
    { code: '+598', country: 'Uruguay', flag: '🇺🇾' },
    { code: '+58', country: 'Venezuela', flag: '🇻🇪' },
  ].sort((a, b) => a.country.localeCompare(b.country));

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        // Sign in
        const result = await signIn(formData.email, formData.password);
        if (result.success) {
          router.push('/');
        } else {
          setError(result.error);
        }
      } else {
        // Sign up
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }

        const userData = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          countryCode: selectedCountryCode
        };

        const result = await signUp(userData);
        if (result.success) {
          router.push('/');
        } else {
          setError(result.error);
        }
      }
    } catch (error) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleCountryCodeSelect = (code) => {
    setSelectedCountryCode(code);
    setCountryMenuAnchor(null);
  };

  const handleCountryMenuOpen = (event) => {
    setCountryMenuAnchor(event.currentTarget);
  };

  const handleCountryMenuClose = () => {
    setCountryMenuAnchor(null);
    setSearchQuery('');
  };

  const handleGoogleSignIn = async () => {
    try {
      setError('');

      // Initialize Google Sign-In
      if (typeof window !== 'undefined' && window.google) {
        const tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
          scope: 'openid email profile',
          callback: async (response) => {
            // Check if user cancelled or there was an error
            if (response.error) {
              console.log('Google Sign-In cancelled or error:', response.error);
              setLoading(false);
              return;
            }
            
            try {
              setLoading(true);
              const result = await signInWithGoogle(response.access_token);
              if (result.success) {
                router.push('/');
              } else {
                setError(result.error);
                setLoading(false);
              }
            } catch (error) {
              setError('Google sign-in failed');
              setLoading(false);
            }
          },
          error_callback: (error) => {
            // Handle errors like popup closed by user
            console.log('Google Sign-In error:', error);
            setLoading(false);
          }
        });
        
        // Request token - this opens the popup
        tokenClient.requestAccessToken();
      } else {
        setError('Google Sign-In not available');
      }
    } catch (error) {
      setError('Google sign-in failed');
      setLoading(false);
    }
  };

  const filteredCountries = countryCodes.filter(country =>
    country.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    country.code.includes(searchQuery)
  );

  return (
    <>
      <GoogleSignInScript />
      <Box sx={{ 
        py: '2rem',
        px: 0,
        m: 0,
        background: 'linear-gradient(135deg, #f5f6f7 0%, #fafbfc 100%)',
        minHeight: '100vh',
        display: 'flex',     
        justifyContent: 'center',
        position: 'relative',
      }}>
      {/* Back Button */}
      <IconButton
        onClick={() => router.back()}
        sx={{
          position: 'absolute',
          top: '1rem',
          left: '1rem',
          backgroundColor: 'transparent',
          '&:hover': {
            backgroundColor: 'rgba(74, 144, 226, 0.1)',
          },
        }}
      >
        <ArrowBack sx={{ color: '#4A90E2' }} />
      </IconButton>

      <Box sx={{ px: '1rem', width: '100%', maxWidth: isMobile ? '400px' : '500px' }}>
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Typography 
                variant={isMobile ? "h4" : "h3"}
                sx={{ 
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  color: '#4A90E2',
                  mb: 1,
                  background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 50%, #2E6DA4 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {isLogin ? 'Sign In' : 'Sign Up'}
              </Typography>
              <Typography 
                variant="body1"
                sx={{ 
                  fontFamily: 'Poppins, sans-serif',
                  color: '#333',
                }}
              >
                {isLogin ? (
                  <>
                    Welcome back to <span style={{ color: '#F47C48' }}>GreekSeaSail</span>
                  </>
                ) : (
                  <>
                    Join <span style={{ color: '#F47C48' }}>GreekSeaSail</span> today
                  </>
                )}
              </Typography>
            </Box>

            {/* Error Alert */}
            {error && (
              <Alert severity="error" sx={{ mb: 2, fontFamily: 'Poppins, sans-serif' }}>
                {error}
              </Alert>
            )}

            {/* Form */}
            <Box component="form" onSubmit={handleSubmit}>
              {!isLogin && (
              <TextField
                fullWidth
                name="name"
                label="Full Name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleInputChange}
                required={!isLogin}
                sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: '#4A90E2' }} />
                    </InputAdornment>
                  ),
                }}
              />
              )}

              {!isLogin && (
                <TextField
                  fullWidth
                  name="phone"
                  label="Phone Number"
                  placeholder="123 456 7890"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required={!isLogin}
                  sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5,
                            cursor: 'pointer',
                          }}
                          onClick={handleCountryMenuOpen}
                        >
                          <Box
                            sx={{
                              color: '#4A90E2',
                              fontWeight: 600,
                              fontSize: '0.875rem',
                              textShadow: '0 0 8px rgba(74, 144, 226, 0.3)',
                              filter: 'drop-shadow(0 0 4px rgba(74, 144, 226, 0.2))',
                            }}
                          >
                            {selectedCountryCode}
                          </Box>
                          <KeyboardArrowDown 
                            sx={{ 
                              color: '#4A90E2', 
                              fontSize: '1rem',
                              transition: 'transform 0.1s',
                              transform: countryMenuAnchor ? 'rotate(180deg)' : 'rotate(0deg)',
                            }} 
                          />
                        </Box>
                      </InputAdornment>
                    ),
                  }}
                />
              )}

              <TextField
                fullWidth
                name="email"
                type="email"
                label="Email"
                placeholder="example@gmail.com"
                value={formData.email}
                onChange={handleInputChange}
                required
                sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: '#4A90E2' }} />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                name="password"
                type={showPassword ? 'text' : 'password'}
                label="Password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleInputChange}
                required
                sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: '#4A90E2' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={togglePasswordVisibility}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
              />

              {!isLogin && (
                <TextField
                  fullWidth
                  name="confirmPassword"
                  type="password"
                  label="Confirm Password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required={!isLogin}
                  sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: '#4A90E2' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              )}

                          <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={loading}
                            sx={{
                              fontFamily: 'Poppins, sans-serif',
                              fontWeight: 600,
                              py: 1.5,
                              mb: 2,
                            background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                            boxShadow: '0 4px 16px rgba(74, 144, 226, 0.3), 0 0 20px rgba(74, 144, 226, 0.2)',
                            filter: 'drop-shadow(0 0 8px rgba(74, 144, 226, 0.3))',
                            borderRadius: 2,
                              '&:hover': {
                                background: 'linear-gradient(135deg, #357ABD 0%, #2E6DA4 100%)',
                                boxShadow: '0 8px 24px rgba(74, 144, 226, 0.4), 0 0 30px rgba(74, 144, 226, 0.3)',
                                filter: 'drop-shadow(0 0 12px rgba(74, 144, 226, 0.4))',
                              },
                              '&:disabled': {
                                background: '#ccc',
                                boxShadow: 'none',
                                filter: 'none',
                              },
                            }}
                          >
                            {loading ? 'Loading...' : (isLogin ? 'Sign In' : 'Sign Up')}
                          </Button>
            </Box>

            {/* Divider and Google Login - Only show for Sign In */}
            {isLogin && (
              <>
                <Divider sx={{ my: 2 }}>
                  <Typography variant="body2" sx={{ color: '#333', fontFamily: 'Poppins, sans-serif' }}>
                    OR
                  </Typography>
                </Divider>

                {/* Social Login */}
                <Button
                  fullWidth
                  variant="outlined"
                  disabled={loading}
                  onClick={handleGoogleSignIn}
                  startIcon={<Google sx={{ color: '#4A90E2' }} />}
                  sx={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 500,
                              borderColor: '#ccc',
                              color: '#4A90E2',
                              backgroundColor: 'white',
                              mb: 3,
                              py: 1.5,
                              borderRadius: 2,
                    '&:hover': {
                      borderColor: '#999',
                      backgroundColor: 'rgba(74, 144, 226, 0.05)',
                    },
                    '&:disabled': {
                      borderColor: '#ccc',
                      color: '#999',
                      backgroundColor: '#f5f5f5',
                    },
                  }}
                >
                  Continue with Google
                </Button>
              </>
            )}

            {/* Toggle Login/Signup */}
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="body2" sx={{ color: '#333', fontFamily: 'Poppins, sans-serif' }}>
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                            <Button
                              onClick={() => setIsLogin(!isLogin)}
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontWeight: 600,
                                color: '#4A90E2',
                                textTransform: 'none',
                                ml: 0.5,
                                '&:hover': {
                                  backgroundColor: 'transparent',
                                  textDecoration: 'underline',
                                },
                              }}
                            >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </Button>
              </Typography>
            </Box>
      </Box>

      {/* Country Code Menu */}
      <Menu
        anchorEl={countryMenuAnchor}
        open={Boolean(countryMenuAnchor)}
        onClose={handleCountryMenuClose}
        transitionDuration={0}
        PaperProps={{
          sx: {
            maxHeight: 300,
            width: 200,
            borderRadius: 2,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }
        }}
      >
        {/* Search Bar - Sticky Top */}
        <ListSubheader
          sx={{
            position: 'sticky',
            top: 0,
            backgroundColor: 'white',
            zIndex: 1,
            p: 0,
            borderBottom: '1px solid #f0f0f0',
            flexShrink: 0,
          }}
        >
          <TextField
            size="small"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={(e) => e.stopPropagation()}
            onBlur={(e) => e.stopPropagation()}
            sx={{
              width: '100%',
              '& .MuiOutlinedInput-root': {
                borderRadius: 0,
                border: 'none',
                '& fieldset': {
                  border: 'none',
                },
                '&:hover fieldset': {
                  border: 'none',
                },
                '&.Mui-focused fieldset': {
                  border: 'none',
                },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: '#999', fontSize: '1rem' }} />
                </InputAdornment>
              ),
            }}
          />
        </ListSubheader>
        
        {/* Scrollable Country List */}
        <Box sx={{ 
          overflowY: 'auto', 
          flex: 1,
          maxHeight: 250,
        }}>
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country) => (
              <MenuItem
                key={country.code}
                onClick={() => handleCountryCodeSelect(country.code)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  py: 1,
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.1)',
                  },
                }}
              >
                <Typography sx={{ fontSize: '1.2rem' }}>{country.flag}</Typography>
                <Typography sx={{ fontWeight: 500 }}>{country.code}</Typography>
                <Typography sx={{ color: '#666', fontSize: '0.875rem' }}>
                  {country.country}
                </Typography>
              </MenuItem>
            ))
          ) : (
            <Box sx={{ 
              p: 2, 
              textAlign: 'center',
              color: '#999',
              fontStyle: 'italic',
            }}>
              <Typography variant="body2">
                No results found
              </Typography>
            </Box>
          )}
        </Box>
      </Menu>
      </Box>
    </>
  );
};
