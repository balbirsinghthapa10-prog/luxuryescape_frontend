import TravelPermit from '@/components/TravelPermit/TravelPermit'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Travel Permits',
  description: 'Get information about travel permits for Nepal, Bhutan & Tibet with Nepal Luxury Escapes. We help you obtain all necessary permits for your luxury travel experience.',
  keywords: ['travel permits Nepal', 'Bhutan travel permits', 'Tibet travel permits', 'visa assistance', 'travel documentation'],
  openGraph: {
    title: 'Travel Permits | Nepal Luxury Escapes',
    description: 'Get information about travel permits for Nepal, Bhutan & Tibet with expert assistance. We help you obtain all necessary permits for your luxury travel experience.',
    url: 'https://nepalluxuryescapes.com/permits',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Travel Permits for Nepal, Bhutan & Tibet',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Travel Permits | Nepal Luxury Escapes',
    description: 'Get information about travel permits for Nepal, Bhutan & Tibet with expert assistance.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/permits',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page = () => {
    return (
        <div>
            <TravelPermit/>
        </div>
    )
}

export default page
