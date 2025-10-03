'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useLoading } from './LoadingProvider';

export const NavigationLoader = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { showLoading, hideLoading } = useLoading();

  useEffect(() => {
    // Hide loading when navigation completes
    hideLoading();
  }, [pathname, searchParams, hideLoading]);

  return null;
};
