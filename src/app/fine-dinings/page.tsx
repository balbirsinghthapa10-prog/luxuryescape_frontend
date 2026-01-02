import FIneDInings from '@/components/FineDinings/FIneDInings';
import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Fine Dining',
  description: 'Experience exquisite fine dining in Nepal, Bhutan & Tibet with Nepal Luxury Escapes. Discover world-class restaurants and culinary experiences in luxury settings.',
  keywords: ['fine dining Nepal', 'luxury restaurants Nepal', 'fine dining Bhutan', 'fine dining Tibet', 'culinary experiences'],
  openGraph: {
    title: 'Fine Dining | Nepal Luxury Escapes',
    description: 'Experience exquisite fine dining in Nepal, Bhutan & Tibet with world-class restaurants and culinary experiences in luxury settings.',
    url: 'https://nepalluxuryescapes.com/fine-dinings',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Fine Dining Experiences in Nepal, Bhutan & Tibet',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fine Dining | Nepal Luxury Escapes',
    description: 'Experience exquisite fine dining in Nepal, Bhutan & Tibet with world-class restaurants.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/fine-dinings',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const page = () => {
  return <FIneDInings />;
};

export default page;
