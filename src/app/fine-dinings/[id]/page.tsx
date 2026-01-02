import SingleFIne from '@/components/FineDinings/SingleFIne';
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getFineBySlug } from '@/services/dinings'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  try {
    const fineData = await getFineBySlug(params.id)
    const fine = fineData?.data
    
    if (!fine) {
      return {
        title: 'Fine Dining Experience',
        description: 'Discover exquisite fine dining experiences in Nepal, Bhutan & Tibet with Nepal Luxury Escapes. Experience world-class cuisine in luxury settings.',
      }
    }

    const title = fine.name || fine.title || 'Fine Dining Experience'
    const description = fine.description || fine.overview || `Discover exquisite fine dining experiences in Nepal, Bhutan & Tibet with Nepal Luxury Escapes. Experience world-class cuisine in luxury settings.`
    const image = fine.thumbnail || fine.image || 'https://nepalluxuryescapes.com/og.jpg'
    const url = `https://nepalluxuryescapes.com/fine-dinings/${params.id}`
    const keywords = [
      'fine dining experience',
      'luxury restaurant',
      'Nepal fine dining',
      'Bhutan fine dining',
      'Tibet fine dining',
      title,
      ...(fine.location ? [fine.location] : []),
      ...(fine.country ? [fine.country] : [])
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
      title: 'Fine Dining Experience',
      description: 'Discover exquisite fine dining experiences in Nepal, Bhutan & Tibet with Nepal Luxury Escapes. Experience world-class cuisine in luxury settings.',
    }
  }
}

const page = ({ params }: { params: { id: string } }) => {
  if (!params.id || typeof params.id !== 'string') {
    notFound()
  }
  
  return <SingleFIne id={params.id} />;
};
export default page;
