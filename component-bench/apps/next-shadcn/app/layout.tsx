import './globals.css';
import { HydrationMark } from './hydration-mark';

export const metadata = {
  title: 'shadcn/ui — Next.js SSR bench',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <HydrationMark />
      </body>
    </html>
  );
}
