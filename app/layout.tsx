import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { siteUrl } from './site-config';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Hrushikesh Donthula | Computer Science & Full Stack Portfolio',
  description:
    'Portfolio of Hrushikesh Donthula, a third-year Computer Science and Engineering undergraduate at Malla Reddy Engineering College (CGPA 8.42/10) pursuing MERN Full Stack training at NxtWave.',
  keywords: [
    'Hrushikesh Donthula',
    'Computer Science Undergraduate',
    'Full Stack Developer',
    'Web Developer',
    'MERN Full Stack',
    'NxtWave',
    'Malla Reddy Engineering College',
    'Python',
    'JavaScript',
    'React',
    'Node.js',
    'Express.js',
    'SQL',
  ],
  authors: [{ name: 'Hrushikesh Donthula', url: siteUrl }],
  creator: 'Hrushikesh Donthula',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Hrushikesh Donthula | Computer Science & Full Stack Portfolio',
    description:
      'Third-year CSE undergraduate at Malla Reddy Engineering College (CGPA 8.42/10) pursuing MERN Full Stack training through NxtWave.',
    type: 'website',
    url: siteUrl,
    siteName: 'Hrushikesh Donthula — Portfolio',
    images: [
      {
        url: '/og.png',
        width: 1672,
        height: 941,
        alt: 'Hrushikesh Donthula — Computer Science & MERN Full Stack Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hrushikesh Donthula | Computer Science & Full Stack Portfolio',
    description:
      'Third-year CSE undergraduate at Malla Reddy Engineering College (CGPA 8.42/10) pursuing MERN Full Stack training through NxtWave.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <link rel="shortcut icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
