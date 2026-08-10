import '@mantine/core/styles.css';
import React from 'react';
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import { Providers } from './providers';
import { HydrationMark } from './hydration-mark';

export const metadata = {
  title: 'Next + Mantine — kitchen sink',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <Providers>{children}</Providers>
        <HydrationMark />
      </body>
    </html>
  );
}
