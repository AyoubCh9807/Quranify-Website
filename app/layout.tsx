import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Lexend, Amiri } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
});

const lexend = Lexend({
  subsets: ['latin'],
  variable: '--font-lexend',
});

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
});

export const metadata: Metadata = {
  title: 'Quranify | Master the Quran through Play & AI',
  description: 'An interactive Quran learning experience powered by Next.js and Gemini AI. Test your memory, complete verses, and generate spiritual art.',
  icons: {
    icon: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${lexend.variable} ${amiri.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="antialiased font-jakarta">
        {children}
      </body>
    </html>
  );
}
