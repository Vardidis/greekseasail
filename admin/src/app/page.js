'use client';

import React from 'react';
import { BaseLayout } from '../components/BaseLayout';
import { CalendarView } from '../components/CalendarView';
import { Box } from '@mui/material';

export default function Home() {
  return (
    <BaseLayout>
      <Box>
        <CalendarView />
      </Box>
    </BaseLayout>
  );
}
