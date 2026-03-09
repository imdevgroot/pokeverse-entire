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
  title: 'PokéPortal — The Ultimate Pokémon Hub',
  description: 'Your all-in-one Pokémon portal. Latest news, Pokédex, TCG, team builder, calculators, and more — all in one place.',
  keywords: 'pokedex, pokemon, pokémon, pokemon news, pokemon tcg, team builder, damage calculator, pokemon portal',

  openGraph: {
    title: 'PokéPortal v3',
    description: 'Your all-in-one Pokémon hub — news, Pokédex, TCG, tools, and more.',
    url: 'https://pokedex-v3-nupeeks.vercel.app',
    siteName: 'PokéPortal v3',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'PokéPortal v3' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PokéPortal v3',
    description: 'Your all-in-one Pokémon hub — news, Pokédex, TCG, tools, and more.',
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
