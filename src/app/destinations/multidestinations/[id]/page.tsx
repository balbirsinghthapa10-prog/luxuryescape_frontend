import SinglePackage from '@/components/Destionation/SinglePackage/SinglePackage'
import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTourBySlug } from '@/services/tours'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  try {
    const tourData = await getTourBySlug(params.id)
    const tour = tourData?.data?.specificTour
    
    if (!tour) {
      return {
        title: 'Multi-Destination Luxury Tour',
        description: 'Discover our exclusive multi-destination luxury tour package. Experience the best of Nepal, Bhutan & Tibet with luxury accommodations, private guides, and bespoke itineraries.',
      }
    }

    const title = tour.tourName || 'Multi-Destination Luxury Tour'
    const description = tour.tourOverview || `Experience the best of Nepal, Bhutan & Tibet with our exclusive multi-destination luxury tour package. Discover stunning landscapes, rich cultures, and world-class accommodations across the Himalayas.`
    const image = tour.thumbnail || tour.itineraryDayPhoto?.[0] || 'https://nepalluxuryescapes.com/og.jpg'
    const url = `https://nepalluxuryescapes.com/destinations/multidestinations/${params.id}`
    const keywords = [
      'multi-destination tour',
      'Nepal Bhutan Tibet tour',
      'luxury multi-country tour',
      'Himalayan luxury tour',
      'bespoke multi-destination',
      title,
      ...(tour.country ? [tour.country] : []),
      ...(tour.destinations?.map((d: any) => d.city).filter(Boolean) || [])
    ]

    return {
      title,
      description: description.substring(0, 160),
      keywords,
      openGraph: {
        title: `${title} | Nepal Luxury Escapes`,
        description: description.substring(0, 160),
        url,
        type: 'website',
        siteName: 'Nepal Luxury Escapes',
        images: [
          {
            url: image,
            width: 1200,
            height: 630,
            alt: title,
          }
        ],
        locale: 'en_US',
      },
      twitter: {
        card: 'summary_large_image',
        title: `${title} | Nepal Luxury Escapes`,
        description: description.substring(0, 160),
        images: [image],
      },
      alternates: {
        canonical: url,
      },
      robots: {
        index: true,
        follow: true,
      },
    }
  } catch (error) {
    return {
      title: 'Multi-Destination Luxury Tour',
      description: 'Discover our exclusive multi-destination luxury tour package. Experience the best of Nepal, Bhutan & Tibet with luxury accommodations, private guides, and bespoke itineraries.',
    }
  }
}

const page = ({params}:{params:{id:string}}) => {
    if (!params.id || typeof params.id !== 'string') {
        notFound()
    }
    
    return (
        <div>
            <SinglePackage id={params.id}/>
        </div>
    )
}

export default page