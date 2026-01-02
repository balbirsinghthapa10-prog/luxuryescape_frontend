import Tailor from "@/components/Tailor/Tailor"
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tailor-Made Travel',
  description: 'Create your perfect luxury travel experience with Nepal Luxury Escapes. Customize your journey to Nepal, Bhutan & Tibet with personalized itineraries and exclusive experiences.',
  keywords: ['tailor-made travel Nepal', 'custom travel packages', 'personalized luxury travel', 'bespoke itineraries', 'custom travel planning'],
  openGraph: {
    title: 'Tailor-Made Travel | Nepal Luxury Escapes',
    description: 'Create your perfect luxury travel experience with personalized itineraries and exclusive experiences in Nepal, Bhutan & Tibet.',
    url: 'https://nepalluxuryescapes.com/tailor-made',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Tailor-Made Luxury Travel',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tailor-Made Travel | Nepal Luxury Escapes',
    description: 'Create your perfect luxury travel experience with personalized itineraries and exclusive experiences.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/tailor-made',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page = () => {
    return(
        <Tailor/>
    )
}

export default page