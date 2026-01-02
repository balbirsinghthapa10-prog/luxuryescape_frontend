import type { Metadata } from 'next';
import './globals.css';
import { Provider } from '@/provider/Provider';
import { Toaster } from 'sonner';
import Navbar from '@/shared/Navbar/Navbar';
import ScrollToTop from '@/shared/ScrollToTop';
import { poppins } from '@/utility/font';
import Footer from '@/shared/Footer/Footer';
import Whatsapp from '@/shared/Whatsapp/Whatsapp';
import StructuredData from './StructuredData';
import Widget2 from '@/shared/TripAdvisor/Widget2';


export const metadata: Metadata = {
  title: {
    default: 'Nepal Luxury Escapes',
    template: '%s | Nepal Luxury Escapes'
  },
  description: 'Experience luxury travel in Nepal, Bhutan & Tibet. Discover exclusive hotels, private tours, and bespoke itineraries designed for ultimate comfort and elegance.',
  keywords: ['Nepal luxury travel', 'Bhutan luxury tours', 'Tibet luxury trips', 'luxury hotels Nepal', 'private tours Nepal', 'bespoke travel'],
  authors: [{ name: 'Nepal Luxury Escapes' }],
  creator: 'Nepal Luxury Escapes',
  publisher: 'Nepal Luxury Escapes',
  metadataBase: new URL('https://nepalluxuryescapes.com'),
  alternates: { 
    canonical: 'https://nepalluxuryescapes.com/',
    languages: {
      'en-US': 'https://nepalluxuryescapes.com/',
    }
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Nepal Luxury Escapes',
    title: 'Nepal Luxury Escapes',
    description: 'Experience luxury travel in Nepal, Bhutan & Tibet. Discover exclusive hotels, private tours, and bespoke itineraries designed for ultimate comfort and elegance.',
    url: 'https://nepalluxuryescapes.com/',
    images: [
      { 
        url: 'https://nepalluxuryescapes.com/og.jpg', 
        width: 1200, 
        height: 630,
        alt: 'Nepal Luxury Escapes - Luxury Travel in Nepal, Bhutan & Tibet'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nepal Luxury Escapes',
    description: 'Experience luxury travel in Nepal, Bhutan & Tibet. Discover exclusive hotels, private tours, and bespoke itineraries designed for ultimate comfort and elegance.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
    creator: '@nepalluxuryescapes'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
  },
  manifest: '/site.webmanifest',
  verification: {
    google: 'your-google-verification-code', // Replace with your actual Google Search Console verification code
  },
  applicationName: 'Nepal Luxury Escapes',
  category: 'Travel',
  classification: 'Travel Agency',
  referrer: 'origin-when-cross-origin',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-primary/5">
      <head>
        {/* Additional meta tags for better SEO */}
        <StructuredData />
        <meta name="theme-color" content="#E8B86D" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="canonical" href="https://nepalluxuryescapes.com/" />
      </head>
      <body className={poppins.className}>
        <div className="bg-primary/5">
          <div className="mx-auto max-w-[2000px]">
            <Provider>
              <Navbar />
              <Whatsapp />
              <Toaster richColors />
              <Widget2 />
              <main className={`${poppins.className}`}>
                {children}
                <ScrollToTop />
              </main>
              <Footer />
            </Provider>
          </div>
        </div>
      </body>
    </html>
  );
}
