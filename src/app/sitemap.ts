import { MetadataRoute } from 'next'
import axios from 'axios'

const baseUrl = 'https://nepalluxuryescapes.com'

// Helper function to fetch data with error handling
async function fetchData(url: string): Promise<any[]> {
  try {
    const response = await axios.get(url)
    // Handle different response structures
    if (response?.data?.data?.tours) {
      return response.data.data.tours
    }
    if (response?.data?.data?.treks) {
      return response.data.data.treks
    }
    if (response?.data?.data?.destinations) {
      return response.data.data.destinations
    }
    if (response?.data?.data?.finedinings) {
      return response.data.data.finedinings
    }
    if (response?.data?.data?.accommodations) {
      return response.data.data.accommodations
    }
    if (Array.isArray(response?.data?.data)) {
      return response.data.data
    }
    if (Array.isArray(response?.data)) {
      return response.data
    }
    return []
  } catch (error) {
    console.error(`Error fetching data from ${url}:`, error)
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const currentDate = new Date().toISOString()
  const baseApiUrl = process.env.NEXT_PUBLIC_BASE_URL

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tours`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/explore-nepal`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/luxury-treks`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/fine-dinings`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hotel-resort`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tailor-made`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/trip-types`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/permits`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: currentDate,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]

  // Destination pages
  const destinationPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/destinations/nepal`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/destinations/bhutan`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/destinations/tibet`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ]

  // Fetch dynamic pages from APIs
  const dynamicPages: MetadataRoute.Sitemap = []

  // Fetch Tours (Destinations) - Nepal, Bhutan, Tibet, Multidestinations
  const countries = ['Nepal', 'Bhutan', 'Tibet', 'Multidestinations']
  for (const country of countries) {
    try {
      const tours = await fetchData(
        `${baseApiUrl}/tour/get/selected?page=1&limit=1000&search=&filter=&sort=asc&country=${country}&activation=active`
      )
      
      tours.forEach((tour: any) => {
        if (tour?.slug) {
          const countryPath = country.toLowerCase() === 'multidestinations' 
            ? 'multidestinations' 
            : country.toLowerCase()
          
          dynamicPages.push({
            url: `${baseUrl}/destinations/${countryPath}/${tour.slug}`,
            lastModified: tour.updatedAt || tour.createdAt || currentDate,
            changeFrequency: 'monthly',
            priority: 0.8,
          })
        }
      })
    } catch (error) {
      console.error(`Error fetching tours for ${country}:`, error)
    }
  }

  // Fetch Luxury Treks
  try {
    const treks = await fetchData(
      `${baseApiUrl}/trek/get-all?page=1&limit=1000&search=&filter=&sort=asc&country=Nepal&activation=active`
    )
    
    treks.forEach((trek: any) => {
      if (trek?.slug) {
        dynamicPages.push({
          url: `${baseUrl}/luxury-treks/${trek.slug}`,
          lastModified: trek.updatedAt || trek.createdAt || currentDate,
          changeFrequency: 'monthly',
          priority: 0.8,
        })
      }
    })
  } catch (error) {
    console.error('Error fetching treks:', error)
  }

  // Fetch Explore Nepal (Destinations)
  try {
    const response = await axios.get(`${baseApiUrl}/destinations?page=1&limit=1000`)
    const destinations = response?.data?.data?.destinations || []
    
    destinations.forEach((destination: any) => {
      // Explore Nepal uses _id instead of slug based on the component
      if (destination?._id || destination?.slug) {
        const id = destination.slug || destination._id
        dynamicPages.push({
          url: `${baseUrl}/explore-nepal/${id}`,
          lastModified: destination.updatedAt || destination.createdAt || currentDate,
          changeFrequency: 'monthly',
          priority: 0.7,
        })
      }
    })
  } catch (error) {
    console.error('Error fetching explore-nepal destinations:', error)
  }

  // Fetch Fine Dinings - Nepal, Bhutan, Tibet
  const fineDiningLocations = ['Nepal', 'Bhutan', 'Tibet']
  for (const location of fineDiningLocations) {
    try {
      const response = await axios.get(
        `${baseApiUrl}/finedining/get-all-details?page=1&limit=1000&search=&country=${location}`
      )
      const fineDinings = response?.data?.data?.formattedData || response?.data?.data || []
      
      fineDinings.forEach((fine: any) => {
        if (fine?.slug) {
          dynamicPages.push({
            url: `${baseUrl}/fine-dinings/${fine.slug}`,
            lastModified: fine.updatedAt || fine.createdAt || currentDate,
            changeFrequency: 'monthly',
            priority: 0.7,
          })
        }
      })
    } catch (error) {
      console.error(`Error fetching fine dinings for ${location}:`, error)
    }
  }

  // Fetch Hotels & Resorts - Nepal, Bhutan, Tibet
  const hotelLocations = ['Nepal', 'Bhutan', 'Tibet']
  for (const location of hotelLocations) {
    try {
      const response = await axios.get(
        `${baseApiUrl}/accommodation/get-selected-data?page=1&limit=1000&search=&country=${location}&sort=asc`
      )
      const accommodations = response?.data?.data?.formattedData || response?.data?.data || []
      
      accommodations.forEach((accom: any) => {
        if (accom?.slug) {
          dynamicPages.push({
            url: `${baseUrl}/hotel-resort/${accom.slug}`,
            lastModified: accom.updatedAt || accom.createdAt || currentDate,
            changeFrequency: 'monthly',
            priority: 0.7,
          })
        }
      })
    } catch (error) {
      console.error(`Error fetching accommodations for ${location}:`, error)
    }
  }

  // Combine all pages
  return [
    ...staticPages,
    ...destinationPages,
    ...dynamicPages,
  ]
}
