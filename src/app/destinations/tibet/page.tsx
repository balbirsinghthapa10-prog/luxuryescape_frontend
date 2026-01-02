import Tibet from '@/components/Destionation/Tibet/Tibet'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tibet Luxury Travel',
  description: 'Discover luxury travel in Tibet with Nepal Luxury Escapes. Experience exclusive hotels, private tours, and bespoke itineraries in the mystical land of Tibet.',
  keywords: ['Tibet luxury travel', 'luxury hotels Tibet', 'private tours Tibet', 'Tibet bespoke travel', 'Tibet luxury tours'],
  openGraph: {
    title: 'Tibet Luxury Travel | Nepal Luxury Escapes',
    description: 'Discover luxury travel in Tibet with exclusive hotels, private tours, and bespoke itineraries in the mystical land of Tibet.',
    url: 'https://nepalluxuryescapes.com/destinations/tibet',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Tibet Luxury Travel',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tibet Luxury Travel | Nepal Luxury Escapes',
    description: 'Discover luxury travel in Tibet with exclusive hotels, private tours, and bespoke itineraries.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/destinations/tibet',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page = () => {
    return (
        <div>
            <Tibet/>
        </div>
    )
}

export default page
