import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'PULSE — City events, less ordinary',
  description: 'A vibrant fictional city events guide: discover, filter, and save experiences. Student frontend project.',
  authors: [{ name: 'Аяла Бақытбек' }],
  applicationName: 'PULSE | CityPulse'
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
