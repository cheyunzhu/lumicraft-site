import type { Metadata, Viewport } from 'next';
import ClientLayout from '@/components/ClientLayout';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://lumicraftlights.com'),
  title: {
    default: 'LumiCraft - Premium Holiday Lighting Manufacturer | Christmas Lights Factory',
    template: '%s | LumiCraft Lights',
  },
  description:
    'Professional holiday lighting manufacturer from Taizhou, China. Christmas string lights, solar garden lights, LED curtain lights, and decorative lighting. OEM & ODM services. Direct factory pricing.',
  keywords: [
    'Christmas lights manufacturer',
    'holiday lighting factory',
    'LED string lights wholesale',
    'solar garden lights supplier',
    'decorative lights OEM',
    'curtain lights bulk',
    'fairy lights manufacturer China',
    'outdoor lighting supplier',
  ],
  openGraph: {
    type: 'website',
    siteName: 'LumiCraft International',
    title: 'LumiCraft - Premium Holiday Lighting Manufacturer',
    description:
      'Direct factory pricing on Christmas lights, solar garden lights, and decorative LED lighting. OEM/ODM welcome. Serving 80+ countries.',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'LumiCraft Holiday Lights' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LumiCraft - Holiday Lighting Manufacturer',
    description:
      'Factory-direct Christmas lights, solar garden lights, and LED decorative lighting. OEM/ODM services available.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

export const viewport: Viewport = {
  themeColor: '#1e3a8a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LumiCraft International',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://lumicraftlights.com',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://lumicraftlights.com'}/images/logo.png`,
    description: 'Professional holiday lighting manufacturer based in Taizhou, Zhejiang, China.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Industrial Zone, Linhai',
      addressLocality: 'Taizhou',
      addressRegion: 'Zhejiang',
      postalCode: '317000',
      addressCountry: 'CN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+86-576-8XXX-XXXX',
      contactType: 'sales',
      availableLanguage: ['English', 'Spanish', 'Chinese'],
    },
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'LumiCraft International',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://lumicraftlights.com',
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
