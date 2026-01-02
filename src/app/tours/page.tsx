import Tours from "@/components/Tours/Tours"
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Luxury Tours',
  description: 'Discover our curated luxury tours in Nepal, Bhutan & Tibet. Experience exclusive accommodations, private guides, and bespoke itineraries designed for the discerning traveler.',
  keywords: ['luxury tours Nepal', 'luxury tours Bhutan', 'luxury tours Tibet', 'private tours', 'bespoke travel packages'],
  openGraph: {
    title: 'Luxury Tours | Nepal Luxury Escapes',
    description: 'Discover our curated luxury tours in Nepal, Bhutan & Tibet with exclusive accommodations, private guides, and bespoke itineraries.',
    url: 'https://nepalluxuryescapes.com/tours',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Luxury Tours in Nepal, Bhutan & Tibet',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxury Tours | Nepal Luxury Escapes',
    description: 'Discover our curated luxury tours in Nepal, Bhutan & Tibet with exclusive accommodations and private guides.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/tours',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page=()=>{
    return(
        <Tours/>
    )
}

export default page