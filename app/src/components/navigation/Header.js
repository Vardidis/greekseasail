'use client';

import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  IconButton,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  Link,
  Drawer,
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Divider,
} from '@mui/material';
import { Menu as MenuIcon, Person, Home, RoomService, Phone, Login, AccountCircle, BookOnline, Logout, Settings, Language, Notifications, Help, Info } from '@mui/icons-material';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../hooks/useAuth';
import { useDeviceDetection } from '../../utils/deviceDetection';
import { useLoading } from '../common/LoadingProvider';

/**
 * Header Component
 * Single Responsibility: Handles main navigation and user interface
 * Interface Segregation: Separate mobile and desktop navigation
 */
export const Header = () => {
  const router = useRouter();
  const { user, signOut, isAuthenticated } = useAuth();
  const { showLoading } = useLoading();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [menuAnchorEl, setMenuAnchorEl] = React.useState(null);
  const [settingsDrawerOpen, setSettingsDrawerOpen] = React.useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  
  // Helper function to navigate with instant loading
  const navigateWithLoading = React.useCallback((path) => {
    showLoading();
    router.push(path);
  }, [router, showLoading]);
  
  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleNavigationMenuOpen = (event) => {
    setMenuAnchorEl(event.currentTarget);
  };

  const handleNavigationMenuClose = () => {
    setMenuAnchorEl(null);
  };

  const handleSettingsDrawerOpen = () => {
    setSettingsDrawerOpen(true);
  };

  const handleSettingsDrawerClose = () => {
    setSettingsDrawerOpen(false);
  };

  const handleSettingsDialogOpen = () => {
    setSettingsDialogOpen(true);
  };

  const handleSettingsDialogClose = () => {
    setSettingsDialogOpen(false);
  };

  // Scroll detection
  React.useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { label: 'Αρχική', href: '/', icon: Home },
    { label: 'Υπηρεσίες', href: '/services', icon: RoomService },
    { label: 'Επικοινωνία', href: '/contact', icon: Phone },
  ];

  return (
    <AppBar 
      position="sticky" 
      elevation={isScrolled ? 4 : 0}
      sx={{ 
        background: isScrolled 
          ? 'rgba(128, 128, 128, 0.1)' 
          : 'transparent',
        boxShadow: isScrolled 
          ? '0 8px 32px rgba(0, 0, 0, 0.1)' 
          : 'none',
        backdropFilter: 'blur(10px)',
        borderBottom: 'none',
        '&::after': {
          content: '""',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.08) 40%, rgba(0, 0, 0, 0.08) 60%, transparent 100%)',
        },
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          boxShadow: isScrolled 
            ? '0 12px 40px rgba(0, 0, 0, 0.15)' 
            : '0 4px 16px rgba(0, 0, 0, 0.1)',
        },
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', alignItems: 'center', px: '1rem' }}>
        {/* Left Side - Burger Menu (Mobile) / Logo (Desktop) */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {isMobile ? (
            <IconButton
              size="large"
              aria-label="menu"
              onClick={handleNavigationMenuOpen}
              sx={{
                borderRadius: 2,
                color: '#4A90E2',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  backgroundColor: 'rgba(74, 144, 226, 0.1)',
                  transform: 'scale(1.1)',
                  boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)',
                },
                '&:focus': {
                  outline: 'none',
                },
              }}
            >
              <MenuIcon sx={{ fontSize: 28 }} />
            </IconButton>
          ) : (
            <Box 
              onClick={() => navigateWithLoading('/')}
      sx={{ 
                display: 'flex', 
                alignItems: 'center',
                transition: 'transform 0.3s ease-in-out',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            >
              <Box
          sx={{ 
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -2,
                    left: -2,
                    right: -2,
                    bottom: -2,
                    background: 'linear-gradient(45deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))',
                    borderRadius: '50%',
                    zIndex: -1,
                    animation: 'pulse 2s ease-in-out infinite',
                    '@keyframes pulse': {
                      '0%, 100%': {
                        opacity: 0.5,
                        transform: 'scale(1)',
                      },
                      '50%': {
                        opacity: 0.8,
                        transform: 'scale(1.1)',
                      },
                    },
                  },
                }}
              >
                <Image
                  src="/gsslogo_simple.png"
                  alt="Triada Logo"
                  width={40}
                  height={40}
                />
              </Box>
            </Box>
          )}
        </Box>

        {/* Center - Logo (Mobile) / Navigation (Desktop) */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {isMobile ? (
            <Box 
              onClick={() => navigateWithLoading('/')}
              sx={{ 
                display: 'flex', 
                alignItems: 'center',
                transition: 'transform 0.3s ease-in-out',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -2,
                    left: -2,
                    right: -2,
                    bottom: -2,
                    background: 'linear-gradient(45deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))',
                    borderRadius: '50%',
                    zIndex: -1,
                    animation: 'pulse 2s ease-in-out infinite',
                    '@keyframes pulse': {
                      '0%, 100%': {
                        opacity: 0.5,
                        transform: 'scale(1)',
                      },
                      '50%': {
                        opacity: 0.8,
                        transform: 'scale(1.1)',
                      },
                    },
                  },
                }}
              >
                <Image
                  src="/gsslogo_simple.png"
                  alt="Triada Logo"
                  width={40}
                  height={40}
                />
              </Box>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
            {navigationItems.map((item) => (
              <Button
                key={item.label}
                  onClick={() => navigateWithLoading(item.href)}
                sx={{
                    cursor: 'pointer',
                    fontFamily: 'Popp, sans-serif',
                    fontWeight: 600,
                    px: 3,
                    py: 1,
                    borderRadius: 3,
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    letterSpacing: '0.3px',
                    color: '#4A90E2',
                    transition: 'background-color 0.2s ease, color 0.2s ease',
                  '&:hover': {
                      backgroundColor: 'rgba(74, 144, 226, 0.08)',
                      color: '#357ABD',
                  },
                  '&:focus': {
                    outline: 'none',
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        )}
        </Box>

        {/* Right Side - Profile Icon */}
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="user-menu"
            aria-haspopup="true"
            onClick={handleProfileMenuOpen}
            sx={{
              borderRadius: '50%',
              color: '#4A90E2',
              transition: 'all 0.3s ease-in-out',
              p: isAuthenticated && user?.picture ? 0.5 : 1,
              '&:hover': {
                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                transform: 'scale(1.1)',
                boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)',
              },
              '&:focus': {
                outline: 'none',
              },
            }}
          >
            {isAuthenticated && user ? (
              user.picture ? (
                <Box
                  component="img"
                  src={user.picture}
                  alt={user.name || 'User'}
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <Box
              sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: '#f5f5f5',
                    color: '#666',
                    border: '1px solid #e0e0e0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    fontSize: '1rem',
                  }}
                >
                  {user.name ? user.name.charAt(0).toUpperCase() : user.email ? user.email.charAt(0).toUpperCase() : 'U'}
                </Box>
              )
            ) : (
              <Person sx={{ fontSize: 28 }} />
            )}
            </IconButton>
        </Box>

        {/* User Menu Dropdown */}
        <Menu
          id="user-menu"
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleProfileMenuClose}
          sx={{
            '& .MuiPaper-root': {
              fontFamily: 'Poppins, sans-serif',
              borderRadius: 2,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
              border: '1px solid rgba(74, 144, 226, 0.1)',
            },
            '& .MuiMenuItem-root': {
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 500,
              py: 1.5,
              px: 2,
              '&:hover': {
                backgroundColor: 'rgba(74, 144, 226, 0.08)',
              },
            },
          }}
        >
          {/* Settings - Always visible */}
          <MenuItem onClick={() => {
            handleProfileMenuClose();
            if (isMobile) {
              handleSettingsDrawerOpen();
            } else {
              handleSettingsDialogOpen();
            }
          }}>
            <Settings sx={{ mr: 1, color: '#4A90E2', fontSize: 20 }} />
            Settings
          </MenuItem>

          {!isAuthenticated && (
            <MenuItem onClick={() => {
              handleProfileMenuClose();
              navigateWithLoading('/auth');
            }}>
              <Login sx={{ mr: 1, color: '#4A90E2', fontSize: 20 }} />
              Sign In
            </MenuItem>
          )}
          
          {isAuthenticated && (
            <MenuItem onClick={handleProfileMenuClose}>
              <AccountCircle sx={{ mr: 1, color: '#4A90E2', fontSize: 20 }} />
              Profile
            </MenuItem>
          )}
          
          {isAuthenticated && (
            <MenuItem onClick={() => {
              handleProfileMenuClose();
              navigateWithLoading('/bookings');
            }}>
              <BookOnline sx={{ mr: 1, color: '#4A90E2', fontSize: 20 }} />
              Bookings
            </MenuItem>
          )}
          
          {isAuthenticated && (
            <MenuItem onClick={() => {
              handleProfileMenuClose();
              signOut();
            }}>
              <Logout sx={{ mr: 1, color: '#4A90E2', fontSize: 20 }} />
              Log Out
            </MenuItem>
          )}
        </Menu>
      </Toolbar>

      {/* Mobile Navigation Dropdown */}
      <Menu
        id="navigation-menu"
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleNavigationMenuClose}
        sx={{
          '& .MuiPaper-root': {
            fontFamily: 'Poppins, sans-serif',
            borderRadius: 3,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
            border: '1px solid rgba(74, 144, 226, 0.1)',
            mt: 1,
            minWidth: 200,
          },
        }}
        transformOrigin={{ horizontal: 'left', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'left', vertical: 'bottom' }}
      >
        {navigationItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <MenuItem
              key={item.label}
              onClick={() => {
                handleNavigationMenuClose();
                navigateWithLoading(item.href);
              }}
              sx={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 600,
                color: '#4A90E2',
                py: 1.5,
                px: 2,
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(74, 144, 226, 0.1)',
                  color: '#357ABD',
                },
              }}
            >
              <IconComponent sx={{ mr: 1, color: '#4A90E2', fontSize: 20 }} />
              {item.label}
            </MenuItem>
          );
        })}
      </Menu>

      {/* Settings Drawer */}
      <Drawer
        anchor="bottom"
        open={settingsDrawerOpen}
        onClose={handleSettingsDrawerClose}
        sx={{
          '& .MuiDrawer-paper': {
            height: 'auto',
            maxHeight: '80vh',
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            background: 'linear-gradient(180deg, #f5f6f7 0%, #e8ecf0 80%, #d1e7ff 100%)',
            fontFamily: 'Poppins, sans-serif',
            boxShadow: '0 -8px 32px rgba(0, 0, 0, 0.3)',
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
          {/* Drag Handle */}
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            mb: 1,
            '&::before': {
              content: '""',
              width: 40,
              height: 4,
              backgroundColor: '#ccc',
              borderRadius: 2,
            }
          }} />
          
          {/* Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <Settings sx={{ color: '#4A90E2', fontSize: 24, mr: 1.5 }} />
            <Typography 
              variant="h5" 
              sx={{ 
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.5px',
              }}
            >
              Ρυθμίσεις
            </Typography>
          </Box>
          
          {/* Divider */}
          <Divider sx={{ mb: 2, borderColor: 'rgba(74, 144, 226, 0.2)' }} />
          
          {/* Settings Options */}
          <List>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={handleSettingsDrawerClose}
                sx={{
                  borderRadius: 2,
                  py: 1,
                  px: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.08)',
                    transform: 'scale(1.02)',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.2)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <Language sx={{ color: '#4A90E2', fontSize: 20 }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Γλώσσα"
                  sx={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    color: '#4A90E2',
                    fontSize: '1rem',
                  }}
                />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={handleSettingsDrawerClose}
                sx={{
                  borderRadius: 2,
                  py: 1,
                  px: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.08)',
                    transform: 'scale(1.02)',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.2)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <Notifications sx={{ color: '#4A90E2', fontSize: 20 }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Ειδοποιήσεις"
                  sx={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    color: '#4A90E2',
                    fontSize: '1rem',
                  }}
                />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={handleSettingsDrawerClose}
                sx={{
                  borderRadius: 2,
                  py: 1,
                  px: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.08)',
                    transform: 'scale(1.02)',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.2)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <Help sx={{ color: '#4A90E2', fontSize: 20 }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Βοήθεια"
                  sx={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    color: '#4A90E2',
                    fontSize: '1rem',
                  }}
                />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={handleSettingsDrawerClose}
                sx={{
                  borderRadius: 2,
                  py: 1,
                  px: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.08)',
                    transform: 'scale(1.02)',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.2)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36 }}>
                  <Info sx={{ color: '#4A90E2', fontSize: 20 }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Σχετικά"
                  sx={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 600,
                    color: '#4A90E2',
                    fontSize: '1rem',
                  }}
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Settings Dialog (Desktop) */}
      <Dialog
        open={settingsDialogOpen}
        onClose={handleSettingsDialogClose}
        maxWidth="sm"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: 3,
            fontFamily: 'Poppins, sans-serif',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
          },
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pt: 3,
            pb: 2,
          }}
        >
          <Settings sx={{ color: '#4A90E2', fontSize: 28, mr: 1.5 }} />
          <Typography 
            variant="h5" 
            sx={{ 
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.5px',
            }}
          >
            Ρυθμίσεις
          </Typography>
        </DialogTitle>
        
        <Divider sx={{ borderColor: 'rgba(74, 144, 226, 0.2)' }} />
        
        <DialogContent sx={{ px: 3, py: 2 }}>
          <List>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={handleSettingsDialogClose}
                sx={{
                  borderRadius: 2,
                  py: 1.5,
                  px: 2,
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.08)',
                    transform: 'scale(1.02)',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.2)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Language sx={{ color: '#4A90E2', fontSize: 22 }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Γλώσσα"
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 600,
                      color: '#4A90E2',
                      fontSize: '1rem',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={handleSettingsDialogClose}
                sx={{
                  borderRadius: 2,
                  py: 1.5,
                  px: 2,
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.08)',
                    transform: 'scale(1.02)',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.2)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Notifications sx={{ color: '#4A90E2', fontSize: 22 }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Ειδοποιήσεις"
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 600,
                      color: '#4A90E2',
                      fontSize: '1rem',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={handleSettingsDialogClose}
                sx={{
                  borderRadius: 2,
                  py: 1.5,
                  px: 2,
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.08)',
                    transform: 'scale(1.02)',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.2)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Help sx={{ color: '#4A90E2', fontSize: 22 }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Βοήθεια"
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 600,
                      color: '#4A90E2',
                      fontSize: '1rem',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={handleSettingsDialogClose}
                sx={{
                  borderRadius: 2,
                  py: 1.5,
                  px: 2,
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.08)',
                    transform: 'scale(1.02)',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.2)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Info sx={{ color: '#4A90E2', fontSize: 22 }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Σχετικά"
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontFamily: 'Poppins, sans-serif',
                      fontWeight: 600,
                      color: '#4A90E2',
                      fontSize: '1rem',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          </List>
        </DialogContent>
      </Dialog>
    </AppBar>
  );
};
