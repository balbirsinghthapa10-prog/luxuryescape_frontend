import Accommodations from "@/components/Accommodations/Accommodations"
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Luxury Hotels & Resorts',
  description: 'Discover luxury hotels and resorts in Nepal, Bhutan & Tibet with Nepal Luxury Escapes. Experience world-class accommodations and exceptional hospitality.',
  keywords: ['luxury hotels Nepal', 'luxury resorts Nepal', 'luxury hotels Bhutan', 'luxury hotels Tibet', 'premium accommodations'],
  openGraph: {
    title: 'Luxury Hotels & Resorts | Nepal Luxury Escapes',
    description: 'Discover luxury hotels and resorts in Nepal, Bhutan & Tibet with world-class accommodations and exceptional hospitality.',
    url: 'https://nepalluxuryescapes.com/hotel-resort',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Luxury Hotels & Resorts in Nepal, Bhutan & Tibet',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxury Hotels & Resorts | Nepal Luxury Escapes',
    description: 'Discover luxury hotels and resorts in Nepal, Bhutan & Tibet with world-class accommodations.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/hotel-resort',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page=()=>{
    return (
        <Accommodations/>
    )
}

export default page