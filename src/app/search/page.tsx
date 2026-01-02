import Search from "@/components/Search/Search"
import Loader from "@/shared/Loader"
import { Suspense } from "react"
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search for luxury travel experiences in Nepal, Bhutan & Tibet with Nepal Luxury Escapes. Find the perfect tour, trek, or accommodation for your next adventure.',
  keywords: ['search luxury travel', 'Nepal travel search', 'Bhutan tour search', 'Tibet travel search', 'luxury travel finder'],
  openGraph: {
    title: 'Search | Nepal Luxury Escapes',
    description: 'Search for luxury travel experiences in Nepal, Bhutan & Tibet. Find the perfect tour, trek, or accommodation for your next adventure.',
    url: 'https://nepalluxuryescapes.com/search',
    type: 'website',
    siteName: 'Nepal Luxury Escapes',
    images: [
      {
        url: 'https://nepalluxuryescapes.com/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Search Luxury Travel Experiences',
      }
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Search | Nepal Luxury Escapes',
    description: 'Search for luxury travel experiences in Nepal, Bhutan & Tibet.',
    images: ['https://nepalluxuryescapes.com/og.jpg'],
  },
  alternates: {
    canonical: 'https://nepalluxuryescapes.com/search',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const page=()=>{
    return(
        <Suspense fallback={<Loader/>}>
            <Search/>
        </Suspense>
    )
}

export default page