import Terms from '@/components/TermsConditions/Terms'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Read Nepal Luxury Escapes terms and conditions to understand the terms of service for our luxury travel packages and bookings.',
  keywords: ['terms and conditions', 'Nepal Luxury Escapes terms', 'travel terms', 'booking conditions'],
  openGraph: {
    title: 'Terms and Conditions | Nepal Luxury Escapes',
    description: 'Read our terms and conditions to understand the terms of service for our luxury travel packages and bookings.',
    url: 'https://nepalluxuryescapes.com/terms-and-conditions',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Terms and Conditions - Nepal Luxury Escapes',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms and Conditions | Nepal Luxury Escapes',
    description: 'Read our terms and conditions for luxury travel packages and bookings.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/terms-and-conditions',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page = () => {
    return (
        <div>
            <Terms/>
        </div>
    )
}

export default page
