import type {Metadata} from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AFSAR STUDIO — Websites, Software & Digital Solutions',
  description: 'AFSAR STUDIO creates modern websites, custom business software and digital experiences for modern businesses.',
  openGraph: {
    title: 'AFSAR STUDIO — Websites, Software & Digital Solutions',
    description: 'AFSAR STUDIO creates modern websites, custom business software and digital experiences for modern businesses.',
    type: 'website',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="bg-[#050607] text-white antialiased font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

