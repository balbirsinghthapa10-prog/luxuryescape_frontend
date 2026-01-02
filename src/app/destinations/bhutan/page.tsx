import Bhutan from '@/components/Destionation/Bhutan/Bhutan'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bhutan Luxury Travel',
  description: 'Experience luxury travel in Bhutan with Nepal Luxury Escapes. Discover exclusive hotels, private tours, and bespoke itineraries in the Kingdom of Bhutan.',
  keywords: ['Bhutan luxury travel', 'luxury hotels Bhutan', 'private tours Bhutan', 'Bhutan bespoke travel', 'Bhutan luxury tours'],
  openGraph: {
    title: 'Bhutan Luxury Travel | Nepal Luxury Escapes',
    description: 'Experience luxury travel in Bhutan with exclusive hotels, private tours, and bespoke itineraries in the Kingdom of Bhutan.',
    url: 'https://nepalluxuryescapes.com/destinations/bhutan',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Bhutan Luxury Travel',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bhutan Luxury Travel | Nepal Luxury Escapes',
    description: 'Experience luxury travel in Bhutan with exclusive hotels, private tours, and bespoke itineraries.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/destinations/bhutan',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page = () => {
    return (
        <div>
            <Bhutan/>
        </div>
    )
}

export default page
