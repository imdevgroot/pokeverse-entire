import type { Metadata } from 'next';
import { Rajdhani, DM_Sans } from 'next/font/google';
import './globals.css';
import { AudioProvider } from '@/context/AudioContext';
import MobileNav from '@/components/MobileNav';
import BackToTop from '@/components/BackToTop';
import GlobalNav from '@/components/GlobalNav';
import RouteProgress from '@/components/RouteProgress';

const rajdhani = Rajdhani({
  weight: ['600', '700'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PokéDex — The Complete Pokémon Database',
  description: 'The definitive Pokémon data tool. Search, filter, compare, and explore all 1,025 Pokémon with complete forms, stats, moves, and competitive data.',
  keywords: 'pokedex, pokemon, pokémon, all pokemon, pokemon stats, pokemon types, pokemon compare',

  openGraph: {
    title: 'PokeDex v2',
    description: 'The ultimate Pokemon database and toolkit',
    url: 'https://pokedex-v2-nupeeks.vercel.app',
    siteName: 'PokeDex v2',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'PokeDex v2' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PokeDex v2',
    description: 'The ultimate Pokemon database and toolkit',
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${rajdhani.variable} ${dmSans.variable}`}>
      <body>
        <AudioProvider>
          <RouteProgress />
          <GlobalNav />
          <div style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
            {children}
          </div>
          <MobileNav />
          <BackToTop />
        </AudioProvider>
      </body>
    </html>
  );
}
