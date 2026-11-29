import { headers } from 'next/headers';
import '../src/index.css';

const siteDescription = 'Save public Pinterest videos, Idea Pins, GIFs, carousels, and images. No login or pop-up ads. KikPin provides the best source file Pinterest makes available.';

export const metadata = {
  metadataBase: new URL('https://kikpin.me'),
  title: 'KikPin — Pinterest Video, Image & GIF Downloader',
  description: siteDescription,
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png', sizes: '96x96' }, { url: '/favicon.ico', type: 'image/x-icon' }],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: 'KikPin — Pinterest Video, Image & GIF Downloader',
    description: siteDescription,
    type: 'website',
    url: 'https://kikpin.me/',
    siteName: 'KikPin',
  },
  twitter: { card: 'summary_large_image', title: 'KikPin — Pinterest Video, Image & GIF Downloader', description: siteDescription },
};

export const viewport = { themeColor: '#0B0B0E', colorScheme: 'dark' };

const sameAs = [
  'https://microsoftedge.microsoft.com/addons/detail/kikpin-pinterest-video-/kpgnbgodaeeapgnahngpaoijkonoboae',
  'https://addons.mozilla.org/addon/kikpin-pinterest-downloader/',
  'https://www.crunchbase.com/organization/kikpin',
  'https://www.saashub.com/kikpin',
];
const structuredDescription = 'Free, watermark-free Pinterest video (1080p/4K), Idea Pin with audio, GIF, carousel & HD image downloader.';
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://kikpin.me/#organization',
      name: 'KikPin',
      alternateName: 'KikPin.me',
      url: 'https://kikpin.me',
      logo: 'https://kikpin.me/icon.png',
      description: structuredDescription,
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'support@kikpin.me',
        contactType: 'customer support',
      },
      sameAs,
    },
    { '@type': 'WebSite', '@id': 'https://kikpin.me/#website', name: 'KikPin', url: 'https://kikpin.me', dateModified: '2026-11-27', publisher: { '@id': 'https://kikpin.me/#organization' } },
    {
      '@type': 'WebApplication',
      '@id': 'https://kikpin.me/#webapp',
      name: 'KikPin',
      url: 'https://kikpin.me',
      logo: 'https://kikpin.me/icon.png',
      description: structuredDescription,
      sameAs,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript. Works in all modern browsers.',
      dateModified: '2026-11-27',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': 'https://kikpin.me/#organization' },
      isPartOf: { '@id': 'https://kikpin.me/#website' },
    },
  ],
};

export default async function RootLayout({ children }) {
  const requestHeaders = await headers();
  const locale = requestHeaders.get('x-kikpin-locale') || 'en';
  return (
    <html lang={locale} className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body className="bg-[#0B0B0E] text-[#F4F4F6] antialiased selection:bg-[#E60023]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
