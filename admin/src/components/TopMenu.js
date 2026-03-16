'use client';

import React from 'react';
import { Box, Typography, IconButton, Menu, MenuItem, Chip } from '@mui/material';
import { 
  AccountCircleOutlined, 
  LogoutOutlined, 
  CalendarMonthOutlined, 
  EventNoteOutlined, 
  PeopleOutlined, 
  AnalyticsOutlined, 
  SettingsOutlined 
} from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';

export const TopMenu = () => {
  const { user, signOut } = useAuth();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    signOut();
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        top: '1rem',
        left: '1rem',
        right: '1rem',
        backgroundColor: '#ffffff',
        borderRadius: 3,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        padding: '1rem 1.5rem',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          color: 'primary.main',
        }}
      >
        Triada Admin
      </Typography>

      {/* Navigation Options - Desktop Only */}
      <Box 
        sx={{ 
          display: { xs: 'none', md: 'flex' }, 
          alignItems: 'center', 
          gap: 3,
          flex: 1,
          justifyContent: 'center',
        }}
      >
        {[
          { label: 'Πρόγραμμα', icon: CalendarMonthOutlined },
          { label: 'Κρατήσεις', icon: EventNoteOutlined },
          { label: 'Χρήστες', icon: PeopleOutlined },
          { label: 'Ανάλυση', icon: AnalyticsOutlined },
          { label: 'Ρυθμίσεις', icon: SettingsOutlined },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Box
              key={item.label}
              component="a"
              href="#"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.75,
                textDecoration: 'none',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                '&:hover': {
                  '& .menu-icon, & .menu-text': {
                    color: 'primary.main',
                  },
                },
              }}
            >
              <Icon 
                className="menu-icon"
                sx={{ 
                  fontSize: 20, 
                  color: 'text.primary',
                  transition: 'color 0.2s ease',
                }} 
              />
              <Typography
                className="menu-text"
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  fontSize: '1rem',
                  fontWeight: 500,
                  color: 'text.primary',
                  transition: 'color 0.2s ease',
                }}
              >
                {item.label}
              </Typography>
            </Box>
          );
        })}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Chip
          label={user?.role === 'superadmin' ? 'Super Admin' : 'Admin'}
          size="small"
          sx={{
            backgroundColor: 'primary.light',
            color: 'primary.main',
            fontWeight: 600,
            fontFamily: 'Poppins, sans-serif',
            display: { xs: 'none', sm: 'inline-flex' },
          }}
        />
        
        <IconButton
          onClick={handleMenuOpen}
          sx={{
            color: 'primary.main',
            '&:hover': {
              backgroundColor: 'primary.light',
            },
          }}
        >
          <AccountCircleOutlined sx={{ fontSize: 28 }} />
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          sx={{
            '& .MuiPaper-root': {
              borderRadius: 2,
              minWidth: 200,
              fontFamily: 'Poppins, sans-serif',
              mt: 1,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            },
          }}
        >
          {user && (
            <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid rgba(0, 0, 0, 0.08)' }}>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  color: 'text.primary',
                }}
              >
                {user.name}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  color: 'text.secondary',
                  display: 'block',
                  mt: 0.5,
                }}
              >
                {user.role === 'superadmin' ? 'Super Administrator' : 'Administrator'}
              </Typography>
            </Box>
          )}
          
          <MenuItem 
            onClick={handleLogout}
            sx={{
              py: 1.5,
              px: 2,
              fontFamily: 'Poppins, sans-serif',
              '&:hover': {
                backgroundColor: 'primary.light',
              },
            }}
          >
            <LogoutOutlined sx={{ mr: 1.5, fontSize: 20, color: 'primary.main' }} />
            Αποσύνδεση
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

