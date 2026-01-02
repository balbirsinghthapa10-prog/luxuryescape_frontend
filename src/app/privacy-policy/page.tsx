import PrivacyPolicy from '@/components/PrivacyPolicy/PrivacyPolicy'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read Nepal Luxury Escapes privacy policy to understand how we collect, use, and protect your personal information during your luxury travel experience.',
  keywords: ['privacy policy', 'data protection', 'Nepal Luxury Escapes privacy', 'personal information'],
  openGraph: {
    title: 'Privacy Policy | Nepal Luxury Escapes',
    description: 'Read our privacy policy to understand how we collect, use, and protect your personal information during your luxury travel experience.',
    url: 'https://nepalluxuryescapes.com/privacy-policy',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Privacy Policy - Nepal Luxury Escapes',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Nepal Luxury Escapes',
    description: 'Read our privacy policy to understand how we protect your personal information.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/privacy-policy',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page = () => {
    return (
        <div>
            <PrivacyPolicy/>
        </div>
    )
}

export default page
