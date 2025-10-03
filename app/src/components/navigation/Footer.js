'use client';

import React from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Link, 
  Divider,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { Facebook, Instagram, Email, Phone, LocationOn } from '@mui/icons-material';
import Image from 'next/image';

/**
 * Footer Component
 * Single Responsibility: Displays footer information and links
 * Single Responsibility Principle: Only handles footer content
 */
export const Footer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const footerSections = [
    {
      title: 'Σύνδεσμοι',
      links: [
        { label: 'Αρχική', href: '/' },
        { label: 'Κρατήσεις', href: '/bookings' },
        { label: 'Υπηρεσίες', href: '/services' },
        { label: 'Επικοινωνία', href: '/contact' },
      ]
    },
    {
      title: 'Υπηρεσίες',
      links: [
        { label: 'Κρατήσεις', href: '/bookings' },
        { label: 'Διαχείριση', href: '/manage' },
        { label: 'Αναφορές', href: '/reports' },
        { label: 'Βοήθεια', href: '/help' },
      ]
    },
    {
      title: 'Νομικά',
      links: [
        { label: 'Όροι Χρήσης', href: '/terms' },
        { label: 'Πολιτική Απορρήτου', href: '/privacy' },
        { label: 'Cookies', href: '/cookies' },
        { label: 'GDPR', href: '/gdpr' },
      ]
    }
  ];

  const socialLinks = [
    { icon: <Facebook />, href: '#', label: 'Facebook' },
    { icon: <Instagram />, href: '#', label: 'Instagram' },
  ];

  const contactInfo = [
    { icon: <Email />, text: 'info@triada.gr' },
    { icon: <Phone />, text: '+30 6973804621' },
    { 
      icon: <LocationOn />, 
      text: 'Themistokli Sofouli 112, Kalamaria 551 31',
      href: 'https://www.google.com/maps?q=Themistokli%20Sofouli%20112,%20Kalamaria%20551%2031'
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: 'grey.100',
        color: 'text.primary',
        mt: 'auto',
        py: 4,
      }}
    >
      <Box sx={{ mx: 'auto', px: isMobile ? '1rem' : '2rem' }}>
        <Grid container spacing={2} justifyContent="center" sx={{ mx: 'auto', width: '100%' }}>
          {/* Company Info */}
          <Grid item xs={6} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Image
                src="/gsslogo_simple.png"
                alt="Triada Logo"
                width={28}
                height={28}
              />
              <Typography 
                variant="h6" 
                sx={{ 
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  color: 'primary.main',
                }}
              >
                Triada
              </Typography>
            </Box>
            <Typography 
              variant="body2" 
              color="text.secondary"
              sx={{ 
                fontFamily: 'Poppins, sans-serif',
                mb: 2,
              }}
            >
              Η καλύτερη πλατφόρμα διαχείρισης κρατήσεων για τις ανάγκες σας.
            </Typography>
            
          </Grid>

          {/* Footer Sections (single container, 3 items) */}
          {footerSections.map((section, index) => (
            <Grid item xs={6} sm={6} md={3} key={index}>
              <Typography 
                variant="h6" 
                gutterBottom 
                sx={{ 
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                  color: 'primary.main',
                }}
              >
                {section.title}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {section.links.map((link, linkIndex) => (
                  <Link
                    key={linkIndex}
                    href={link.href}
                    color="text.secondary"
                    underline="hover"
                    sx={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '0.875rem',
                      '&:hover': {
                        color: 'primary.main',
                      },
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 2 }} />

        {/* Contact Info Row */}
        <Grid container spacing={1.5} sx={{ mb: 2 }} alignItems="stretch">
          {contactInfo.map((contact, index) => (
            <Grid item xs={4} sm={4} key={index}>
              <Box 
                component={(contact.href || (contact.text && contact.text.trim().startsWith('+'))) ? 'a' : 'div'}
                href={contact.href ? contact.href : (contact.text && contact.text.trim().startsWith('+') ? `tel:${contact.text.replace(/\s/g,'')}` : undefined)}
                target={contact.href ? '_blank' : undefined}
                rel={contact.href ? 'noopener noreferrer' : undefined}
                sx={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: 'center', 
                  gap: 0.75,
                  p: 1.5,
                  borderRadius: 2,
                  backgroundColor: 'rgba(74, 144, 226, 0.05)',
                  border: '1px solid rgba(74, 144, 226, 0.1)',
                  transition: 'all 0.3s ease',
                  textAlign: 'center',
                  height: '100%',
                  textDecoration: 'none',
                  cursor: (contact.href || (contact.text && contact.text.trim().startsWith('+'))) ? 'pointer' : 'default',
                  '&:hover': {
                    backgroundColor: 'rgba(74, 144, 226, 0.08)',
                    border: '1px solid rgba(74, 144, 226, 0.2)',
                    transform: 'translateY(-1px)',
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.15)',
                  },
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    backgroundColor: 'primary.main',
                    color: 'white',
                    flexShrink: 0,
                  }}
                >
                  {contact.icon}
                </Box>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: 500,
                    color: 'text.primary',
                  }}
                >
                  {contact.text}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Bottom Section */}
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexDirection: isMobile ? 'column' : 'row',
            gap: 1,
          }}
        >
          <Typography 
            variant="body2" 
            color="text.secondary"
            sx={{ fontFamily: 'Poppins, sans-serif' }}
          >
            © {new Date().getFullYear()} Triada. Όλα τα δικαιώματα διατηρούνται.
          </Typography>

          {/* Social Links */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            {socialLinks.map((social, index) => (
              <Link
                key={index}
                href={social.href}
                color="text.secondary"
                aria-label={social.label}
                sx={{
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                {social.icon}
              </Link>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
