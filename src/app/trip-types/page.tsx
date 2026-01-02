import TripTypes from "@/components/TripTypes/TripTypes";
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Trip Types',
  description: 'Explore different types of luxury trips available with Nepal Luxury Escapes. Discover adventure tours, cultural experiences, wellness retreats, and more in Nepal, Bhutan & Tibet.',
  keywords: ['trip types', 'luxury travel types', 'adventure tours', 'cultural tours', 'wellness retreats', 'Nepal trip types', 'Bhutan trip types'],
  openGraph: {
    title: 'Trip Types | Nepal Luxury Escapes',
    description: 'Explore different types of luxury trips available with Nepal Luxury Escapes. Discover adventure tours, cultural experiences, wellness retreats, and more.',
    url: 'https://nepalluxuryescapes.com/trip-types',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Trip Types - Nepal Luxury Escapes',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trip Types | Nepal Luxury Escapes',
    description: 'Explore different types of luxury trips available in Nepal, Bhutan & Tibet.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/trip-types',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page = () => {
    return (
        <TripTypes/>
    )
}
export default page;