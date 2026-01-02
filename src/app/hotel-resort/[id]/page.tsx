import SingleAccommodation from "@/components/Accommodations/SingleAccommodation"
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getAccomBySlug } from '@/services/accom'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  try {
    const accomData = await getAccomBySlug(params.id)
    const accom = accomData?.data
    
    if (!accom) {
      return {
        title: 'Luxury Hotel & Resort',
        description: 'Discover luxury hotels and resorts in Nepal, Bhutan & Tibet with Nepal Luxury Escapes. Experience world-class accommodations and exceptional hospitality.',
      }
    }

    const title = accom.name || accom.title || 'Luxury Hotel & Resort'
    const description = accom.description || accom.overview || `Discover luxury hotels and resorts in Nepal, Bhutan & Tibet with Nepal Luxury Escapes. Experience world-class accommodations and exceptional hospitality.`
    const image = accom.thumbnail || accom.image || 'https://nepalluxuryescapes.com/og.jpg'
    const url = `https://nepalluxuryescapes.com/hotel-resort/${params.id}`
    const keywords = [
      'luxury hotel',
      'luxury resort',
      'Nepal luxury accommodation',
      'Bhutan luxury hotel',
      'Tibet luxury resort',
      title,
      ...(accom.location ? [accom.location] : []),
      ...(accom.country ? [accom.country] : []),
      ...(accom.city ? [accom.city] : [])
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
      title: 'Luxury Hotel & Resort',
      description: 'Discover luxury hotels and resorts in Nepal, Bhutan & Tibet with Nepal Luxury Escapes. Experience world-class accommodations and exceptional hospitality.',
    }
  }
}

const page=({params}:{params:{id:string}})=>{
    if (!params.id || typeof params.id !== 'string') {
        notFound()
    }
    
    return (
        <SingleAccommodation id={params.id}/>
    )
}
export default page