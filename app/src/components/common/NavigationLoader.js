'use client';

import { useEffect, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { useLoading } from './LoadingProvider';

const NavigationLoaderInner = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { showLoading, hideLoading } = useLoading();

  useEffect(() => {
    // Hide loading when navigation completes
    hideLoading();
  }, [pathname, searchParams, hideLoading]);

  return null;
};

export const NavigationLoader = () => {
  return (
    <Suspense fallback={null}>
      <NavigationLoaderInner />
    </Suspense>
  );
};
