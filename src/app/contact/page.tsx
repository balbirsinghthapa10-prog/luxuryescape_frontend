import Contact from "@/components/Contact/Contact"
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Nepal Luxury Escapes for your luxury travel needs. Contact us for personalized travel planning, bookings, and expert advice for Nepal, Bhutan & Tibet.',
  keywords: ['contact Nepal Luxury Escapes', 'luxury travel consultation', 'Nepal travel booking', 'Bhutan tour inquiry', 'Tibet travel contact'],
  openGraph: {
    title: 'Contact Us | Nepal Luxury Escapes',
    description: 'Get in touch with Nepal Luxury Escapes for your luxury travel needs. Contact us for personalized travel planning, bookings, and expert advice.',
    url: 'https://nepalluxuryescapes.com/contact',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Contact Nepal Luxury Escapes',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | Nepal Luxury Escapes',
    description: 'Get in touch with Nepal Luxury Escapes for your luxury travel needs.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/contact',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page=()=>{
    return(
        <Contact/>
    )
}

export default page