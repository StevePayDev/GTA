import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import './globals.css';

// Display: condensed, characterful
const display = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['500', '600', '700'],
  display: 'swap',
});

// Body: clean, readable — used sparingly against the display font
const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://gta6atlas.com'),
  title: {
    default: 'GTA6 Atlas — Interactive Map, Locations, Vehicles & More',
    template: '%s · GTA6 Atlas',
  },
  description:
    'The premium interactive intelligence platform for Grand Theft Auto VI. Explore every location, vehicle, weapon, and character in Vice City and Leonida.',
  keywords: ['GTA6', 'GTA VI', 'Grand Theft Auto 6', 'interactive map', 'Vice City', 'Leonida', 'wiki'],
  openGraph: {
    type: 'website',
    title: 'GTA6 Atlas',
    description: 'The premium interactive intelligence platform for Grand Theft Auto VI.',
    siteName: 'GTA6 Atlas',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GTA6 Atlas',
    description: 'Interactive map, locations, vehicles, weapons, and more for GTA VI.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen flex flex-col noise">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
