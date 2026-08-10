'use client';

import React from 'react';

export function HydrationMark() {
  React.useEffect(() => {
    (window as any).__hydratedMs = Math.round(performance.now());
    document.body.setAttribute('data-hydrated', '1');
  }, []);
  return null;
}
