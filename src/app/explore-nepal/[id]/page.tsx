import SingleExplore from '@/components/ExploreNepal/SingleExplore'
import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getDestinationBySlug } from '@/services/destinations'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  try {
    const destinationData = await getDestinationBySlug(params.id)
    const destination = destinationData?.data
    
    if (!destination) {
      return {
        title: 'Explore Nepal Experience',
        description: 'Discover unique experiences in Nepal with Nepal Luxury Escapes. Explore hidden gems, cultural sites, and luxury accommodations across Nepal.',
      }
    }

    const title = destination.title || 'Explore Nepal Experience'
    const description = destination.description || destination.overview || `Discover unique experiences in Nepal with Nepal Luxury Escapes. Explore hidden gems, cultural sites, and luxury accommodations across Nepal.`
    const image = destination.thumbnail || 'https://nepalluxuryescapes.com/og.jpg'
    const url = `https://nepalluxuryescapes.com/explore-nepal/${params.id}`
    const keywords = [
      'explore Nepal experience',
      'Nepal cultural tour',
      'Nepal luxury experience',
      'Nepal hidden gems',
      'Nepal travel experience',
      title,
      ...(destination.destinations?.map((d: any) => d.city).filter(Boolean) || [])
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
      title: 'Explore Nepal Experience',
      description: 'Discover unique experiences in Nepal with Nepal Luxury Escapes. Explore hidden gems, cultural sites, and luxury accommodations across Nepal.',
    }
  }
}

const page = ({params}:{params:{id:string}}) => {
    if (!params.id || typeof params.id !== 'string') {
        notFound()
    }
    
    return (
        <div>
            <SingleExplore id={params.id}/>
        </div>
    )
}

export default page
