import SingleTrek from "@/components/LuxuryTreks/SingleTrek/SingleTrek"
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTrekBySlug } from '@/services/trek'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  try {
    const trekData = await getTrekBySlug(params.id)
    const trek = trekData?.data?.specificTrek
    
    if (!trek) {
      return {
        title: 'Luxury Trek Package',
        description: 'Discover our exclusive luxury trek package in Nepal. Experience premium trekking with luxury accommodations, private guides, and exclusive experiences in the Himalayas.',
      }
    }

    const title = trek.trekName || 'Luxury Trek Package'
    const description = trek.trekOverview || `Experience premium trekking in the Himalayas with our exclusive luxury trek package. Discover stunning mountain landscapes with luxury accommodations, private guides, and exclusive experiences.`
    const image = trek.thumbnail || trek.itineraryDayPhoto?.[0] || 'https://nepalluxuryescapes.com/og.jpg'
    const url = `https://nepalluxuryescapes.com/luxury-treks/${params.id}`
    const keywords = [
      'luxury trek Nepal',
      'premium trekking package',
      'luxury hiking Nepal',
      'exclusive trekking',
      'Himalayan luxury trek',
      title,
      ...(trek.country ? [trek.country] : []),
      ...(trek.destinations?.map((d: any) => d.city).filter(Boolean) || [])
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
      title: 'Luxury Trek Package',
      description: 'Discover our exclusive luxury trek package in Nepal. Experience premium trekking with luxury accommodations, private guides, and exclusive experiences in the Himalayas.',
    }
  }
}

const page=({params}:{params:{id:string}})=>{
    if (!params.id || typeof params.id !== 'string') {
        notFound()
    }
    
    return(
        <SingleTrek id={params.id}/>
    )
}

export default page