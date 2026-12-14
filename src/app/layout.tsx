import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://penny-native.vercel.app'),
  title: 'Penny — Catat jajan 5 detik. Tanpa ribet, tanpa login.',
  description:
    'Pencatat keuangan pribadi 100% lokal di perangkatmu. Atur siklus gajian, pantau jatah harian, dan lihat ke mana uangmu pergi. Unduh gratis Android APK & iOS IPA.',
  icons: {
    icon: '/assets/icon/penny_icon_rounded.png',
    apple: '/assets/icon/penny_icon_rounded.png',
  },
  openGraph: {
    title: 'Penny — Pencatat Keuangan Pribadi 100% Offline',
    description:
      'Catat jajan 5 detik. Tanpa ribet, tanpa login. Semua data berjalan lokal di SQLite perangkatmu.',
    images: ['/assets/screenshots/beranda.png'],
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
