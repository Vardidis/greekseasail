'use client';

import React, { useState } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  Container,
  Paper,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { Login as LoginIcon, HelpOutline, OpenInNew } from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function LoginPage() {
  const router = useRouter();
  const { signIn, isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await signIn(email, password);

    if (result.success) {
      router.push('/');
    } else {
      setError(result.error);
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fafafa',
        fontFamily: 'Poppins, sans-serif',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 3,
            backgroundColor: '#ffffff',
            boxShadow: 'none',
            border: '1px solid rgba(0, 0, 0, 0.08)',
          }}
        >
          {/* Logo */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Box sx={{ position: 'relative', width: 100, height: 100 }}>
              <Image
                src="/gsslogo_simple.png"
                alt="GSS Logo"
                fill
                sizes="100px"
                style={{ objectFit: 'contain' }}
              />
            </Box>
          </Box>

          {/* Title */}
          <Typography
            variant="h4"
            align="center"
            sx={{
              mb: 1,
              fontWeight: 700,
              fontFamily: 'Poppins, sans-serif',
              color: 'primary.main',
            }}
          >
            Triada Admin
          </Typography>

          <Typography
            variant="body2"
            align="center"
            sx={{
              mb: 4,
              color: 'text.secondary',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            Συνδεθείτε για να συνεχίσετε
          </Typography>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  fontFamily: 'Poppins, sans-serif',
                },
              }}
            />

            <TextField
              fullWidth
              label="Κωδικός"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              sx={{
                mb: 3,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                  fontFamily: 'Poppins, sans-serif',
                },
              }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={isLoading}
              startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : <LoginIcon />}
              sx={{
                py: 1.5,
                borderRadius: 2,
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                fontSize: '1rem',
                textTransform: 'none',
              }}
            >
              {isLoading ? 'Σύνδεση...' : 'Σύνδεση'}
            </Button>
          </form>

          {/* Forgot Password Link */}
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Typography
              variant="body2"
              component="a"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setForgotPasswordOpen(true);
              }}
              sx={{
                color: 'text.secondary',
                textDecoration: 'none',
                fontFamily: 'Poppins, sans-serif',
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                '&:hover': {
                  color: 'primary.main',
                  textDecoration: 'underline',
                },
              }}
            >
              Ξεχάσατε τον κωδικό σας;
            </Typography>
          </Box>

          {/* Forgot Password Dialog */}
          <Dialog
            open={forgotPasswordOpen}
            onClose={() => setForgotPasswordOpen(false)}
            maxWidth="xs"
            fullWidth
            sx={{
              '& .MuiDialog-paper': {
                borderRadius: 3,
                fontFamily: 'Poppins, sans-serif',
              },
            }}
          >
            <DialogTitle
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                pt: 4,
                pb: 2,
              }}
            >
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  backgroundColor: 'primary.light',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 2,
                }}
              >
                <HelpOutline sx={{ color: 'primary.main', fontSize: 32 }} />
              </Box>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: 700,
                  fontFamily: 'Poppins, sans-serif',
                  color: 'text.primary',
                  textAlign: 'center',
                  lineHeight: 1.3,
                }}
              >
                Επαναφορά Κωδικού
              </Typography>
            </DialogTitle>

            <DialogContent sx={{ textAlign: 'center', pb: 2 }}>
              <Typography
                variant="body1"
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  color: 'text.secondary',
                  mb: 2,
                  fontStyle: 'italic',
                }}
              >
                Άμα γεράσει ο άνθρωπος ξεχνάει
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  color: 'text.secondary',
                }}
              >
                Επικοινωνήστε με τον διαχειριστή για επαναφορά του κωδικού σας.
              </Typography>
            </DialogContent>

            <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1.5 }}>
              <Button
                onClick={() => {
                  window.open('https://nevrologos.gr/anoia/', '_blank', 'noopener,noreferrer');
                }}
                variant="outlined"
                endIcon={<OpenInNew />}
                sx={{
                  minWidth: 120,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  '&:hover': {
                    borderColor: 'primary.dark',
                    backgroundColor: 'primary.light',
                  },
                }}
              >
                Βοήθεια
              </Button>
              <Button
                onClick={() => setForgotPasswordOpen(false)}
                variant="contained"
                sx={{
                  minWidth: 120,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                }}
              >
                Εντάξει
              </Button>
            </DialogActions>
          </Dialog>

          {/* Footer */}
          <Typography
            variant="caption"
            align="center"
            sx={{
              display: 'block',
              mt: 3,
              color: 'text.secondary',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            © 2025 Triada. Όλα τα δικαιώματα διατηρούνται.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

