'use client';

import { useEffect } from 'react';

export function HydrationMark() {
  useEffect(() => {
    (window as any).__hydratedMs = Math.round(performance.now());
    document.body.setAttribute('data-hydrated', '1');
  }, []);
  return null;
}
