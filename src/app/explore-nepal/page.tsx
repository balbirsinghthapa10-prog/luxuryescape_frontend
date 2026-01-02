import ExploreNepal from '@/components/ExploreNepal/ExploreNepal'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Explore Nepal',
  description: 'Explore the beauty of Nepal with Nepal Luxury Escapes. Discover hidden gems, cultural experiences, and luxury accommodations across the diverse landscapes of Nepal.',
  keywords: ['explore Nepal', 'Nepal travel guide', 'Nepal luxury experiences', 'Nepal cultural tours', 'Nepal hidden gems'],
  openGraph: {
    title: 'Explore Nepal | Nepal Luxury Escapes',
    description: 'Explore the beauty of Nepal with luxury accommodations, cultural experiences, and hidden gems across diverse landscapes.',
    url: 'https://nepalluxuryescapes.com/explore-nepal',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Explore Nepal with Nepal Luxury Escapes',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Explore Nepal | Nepal Luxury Escapes',
    description: 'Explore the beauty of Nepal with luxury accommodations and cultural experiences.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/explore-nepal',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page = () => {
  return (
    <div>
      <ExploreNepal/>
    </div>
  )
}

export default page
