import Checkout from "@/components/Checkout/Checkout"
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Complete your luxury travel booking with Nepal Luxury Escapes. Secure checkout for your Nepal, Bhutan & Tibet travel packages.',
  keywords: ['checkout', 'book travel', 'luxury travel booking', 'Nepal travel booking'],
  openGraph: {
    title: 'Checkout | Nepal Luxury Escapes',
    description: 'Complete your luxury travel booking with secure checkout.',
    url: 'https://nepalluxuryescapes.com/checkout',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Checkout - Nepal Luxury Escapes',
      }
    ],
    locale: 'en_US',
  },
  robots: {
    index: false,
    follow: true,
  },
}

const page=()=>{
    return(
        <Checkout/>
    )
}

export default page