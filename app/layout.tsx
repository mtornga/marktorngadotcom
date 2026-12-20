import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import VisitTracker from '@/components/analytics/VisitTracker';
import { SITE_URL, knowsAboutTopics, siteIdentity } from '@/lib/site-data';
import { buildRootGraphSchema } from '@/lib/schema';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Mark Tornga | AI Engineering, Civic Data & Spatial Hardware — St. Louis, MO',
    template: '%s | Mark Tornga',
  },
  description: siteIdentity.declarativeStatement,
  keywords: [
    ...knowsAboutTopics,
    'St. Louis AI engineer',
    'St. Louis County SI expert',
    'Presidential SI Challenge mentor St. Louis',
    'Missouri AI engineering',
    'Civic Data Commons',
    'Roving Ward',
    'St. Louis Data Company',
  ],
  authors: [{ name: siteIdentity.name, url: SITE_URL }],
  creator: siteIdentity.name,
  alternates: {
    canonical: SITE_URL,
    types: {
      'application/rss+xml': `${SITE_URL}/rss.xml`,
    },
  },
  openGraph: {
    title: 'Mark Tornga — AI Engineering, Civic Data & Spatial Hardware (St. Louis, MO)',
    description: siteIdentity.declarativeStatement,
    url: SITE_URL,
    siteName: 'Mark Tornga',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/api/og?stream=ai&title=${encodeURIComponent(
          'Mark Tornga — AI Engineering, Civic Data & Roving Ward'
        )}`,
        width: 1200,
        height: 630,
        alt: 'Mark Tornga — St. Louis AI Engineering, Civic Data & Spatial Hardware',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@marktornga',
    title: 'Mark Tornga — AI Engineering, Civic Data & Spatial Hardware',
    description: siteIdentity.declarativeStatement,
    images: [
      `${SITE_URL}/api/og?stream=ai&title=${encodeURIComponent(
        'Mark Tornga — AI Engineering, Civic Data & Roving Ward'
      )}`,
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootSchema = buildRootGraphSchema();

  return (
    <html lang="en">
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Mark Tornga — All Dispatches"
          href="/rss.xml"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootSchema) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <Suspense fallback={null}>
          <VisitTracker />
        </Suspense>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
