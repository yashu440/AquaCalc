import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'AquaCalc AI — Water Quality Calculator',
  description:
    'Professional water quality analysis tool. Calculate alkalinity and salinity with precision using AquaCalc AI.',
  keywords: ['water quality', 'alkalinity', 'salinity', 'calculator', 'aquaculture', 'PSS-78'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="app-layout">
          <Navbar />
          <main className="main-content">{children}</main>
        </div>
      </body>
    </html>
  );
}
