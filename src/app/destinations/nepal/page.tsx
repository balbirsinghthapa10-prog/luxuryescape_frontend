import Nepal from '@/components/Destionation/Nepal/Nepal'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nepal Luxury Travel',
  description: 'Discover luxury travel in Nepal with Nepal Luxury Escapes. Experience exclusive hotels, private tours, and bespoke itineraries in the Himalayas.',
  keywords: ['Nepal luxury travel', 'luxury hotels Nepal', 'private tours Nepal', 'Nepal bespoke travel', 'Himalayan luxury tours'],
  openGraph: {
    title: 'Nepal Luxury Travel | Nepal Luxury Escapes',
    description: 'Discover luxury travel in Nepal with exclusive hotels, private tours, and bespoke itineraries in the Himalayas.',
    url: 'https://nepalluxuryescapes.com/destinations/nepal',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Nepal Luxury Travel',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nepal Luxury Travel | Nepal Luxury Escapes',
    description: 'Discover luxury travel in Nepal with exclusive hotels, private tours, and bespoke itineraries.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/destinations/nepal',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page = () => {
    return (
        <div>
            <Nepal/>
        </div>
    )
}

export default page
