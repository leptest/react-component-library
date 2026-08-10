import './globals.css';
import HydrationMark from './hydration-mark';

export const metadata = {
  title: 'React Aria — component bench (Next.js SSR)',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <HydrationMark />
      </body>
    </html>
  );
}
