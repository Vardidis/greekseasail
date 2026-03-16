'use client';

import React from 'react';
import { Box, Typography, Container, Paper, Stack, Button } from '@mui/material';
import { OpenInNew, Download } from '@mui/icons-material';
import { useDeviceDetection } from '../../utils/deviceDetection';
import { MobileAppLayout, DesktopAppLayout } from '../../components/layouts/AppLayout';

const financialFiles = [
  { year: '2021', file: '/2021.pdf' },
  { year: '2022', file: '/2022.pdf' },
  { year: '2023', file: '/2023.pdf' },
  { year: '2024', file: '/2024.pdf' },
];

export default function FinancialStatementsPage() {
  const { isMobile } = useDeviceDetection();

  const content = (
    <Box sx={{ backgroundColor: '#eceff3', minHeight: '100vh', py: isMobile ? 3 : 5 }}>
      <Container maxWidth="md">
        <Typography
          variant={isMobile ? 'h5' : 'h4'}
          sx={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            textAlign: 'center',
            mb: 1,
            color: 'primary.main',
          }}
        >
          Οικονομικά στοιχεία
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontFamily: 'Poppins, sans-serif',
            textAlign: 'center',
            color: 'text.secondary',
            mb: 4,
          }}
        >
          Επιλέξτε το έτος για προβολή ή λήψη του αρχείου PDF.
        </Typography>

        <Stack spacing={2}>
          {financialFiles.map((item) => (
            <Paper
              key={item.year}
              elevation={0}
              sx={{
                p: isMobile ? 2 : 2.5,
                borderRadius: 2,
                border: '1px solid rgba(74, 144, 226, 0.16)',
                backgroundColor: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                flexDirection: isMobile ? 'column' : 'row',
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 600,
                }}
              >
                {item.year}
              </Typography>

              <Stack direction="row" spacing={1.5}>
                <Button
                  component="a"
                  href={item.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  startIcon={<OpenInNew />}
                  sx={{ textTransform: 'none', fontWeight: 600 }}
                >
                  Προβολή
                </Button>
                <Button
                  component="a"
                  href={item.file}
                  download
                  variant="contained"
                  startIcon={<Download />}
                  sx={{ textTransform: 'none', fontWeight: 600 }}
                >
                  Λήψη
                </Button>
              </Stack>
            </Paper>
          ))}
        </Stack>
      </Container>
    </Box>
  );

  if (isMobile) {
    return <MobileAppLayout>{content}</MobileAppLayout>;
  }

  return <DesktopAppLayout>{content}</DesktopAppLayout>;
}
