import About from "@/components/About/About"
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Nepal Luxury Escapes - your premier luxury travel partner for Nepal, Bhutan & Tibet. Discover our story, mission, and commitment to exceptional travel experiences.',
  keywords: ['about Nepal Luxury Escapes', 'luxury travel company', 'Nepal travel agency', 'Bhutan tours', 'Tibet luxury travel'],
  openGraph: {
    title: 'About Us | Nepal Luxury Escapes',
    description: 'Learn about Nepal Luxury Escapes - your premier luxury travel partner for Nepal, Bhutan & Tibet. Discover our story, mission, and commitment to exceptional travel experiences.',
    url: 'https://nepalluxuryescapes.com/about',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'About Nepal Luxury Escapes',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | Nepal Luxury Escapes',
    description: 'Learn about Nepal Luxury Escapes - your premier luxury travel partner for Nepal, Bhutan & Tibet.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/about',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page=()=>{
    return(
        <div>
            <About/>
        </div>
    )
}

export default page