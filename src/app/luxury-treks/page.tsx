import LuxuryTreks from "@/components/LuxuryTreks/LuxuryTreks"
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Luxury Treks',
  description: 'Experience luxury trekking in Nepal with Nepal Luxury Escapes. Discover premium trekking packages with luxury accommodations, private guides, and exclusive experiences.',
  keywords: ['luxury treks Nepal', 'premium trekking', 'luxury hiking Nepal', 'exclusive trekking packages', 'Himalayan luxury treks'],
  openGraph: {
    title: 'Luxury Treks | Nepal Luxury Escapes',
    description: 'Experience luxury trekking in Nepal with premium packages, luxury accommodations, private guides, and exclusive experiences.',
    url: 'https://nepalluxuryescapes.com/luxury-treks',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Luxury Treks in Nepal',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxury Treks | Nepal Luxury Escapes',
    description: 'Experience luxury trekking in Nepal with premium packages and exclusive accommodations.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/luxury-treks',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page=()=>{
    return(
        <LuxuryTreks/>
    )
}

export default page