export default function StructuredData() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://nepalluxuryescapes.com/#organization',
    name: 'Nepal Luxury Escapes',
    alternateName: ['NLE', 'Nepal Luxury Escapes Tours'],
    url: 'https://nepalluxuryescapes.com/',
    logo: {
      '@type': 'ImageObject',
      url: 'https://nepalluxuryescapes.com/luxlogo.png',
      width: 512,
      height: 512
    },
    sameAs: [
      'https://www.facebook.com/going2nepal/',
      'https://www.instagram.com/goingnepal/?hl=en'
    ],
    contactPoint: [{
      '@type': 'ContactPoint',
      telephone: '+9779851032961',
      contactType: 'customer service',
      areaServed: ['NP', 'BT', 'CN-Tibet'],
      availableLanguage: ['en', 'ne']
    }]
  };

  const travelAgency = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': 'https://nepalluxuryescapes.com/#travel-agency',
    name: 'Nepal Luxury Escapes',
    description: 'Experience luxury travel in Nepal, Bhutan & Tibet. Discover exclusive hotels, private tours, and bespoke itineraries designed for ultimate comfort and elegance.',
    url: 'https://nepalluxuryescapes.com/',
    image: 'https://nepalluxuryescapes.com/og.jpg',
    logo: 'https://nepalluxuryescapes.com/luxlogo.png',
    telephone: '+9779851032961',
    email: 'goingnepal@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Uttardhoka',
      addressLocality: 'Kathmandu',
      addressCountry: 'NP'
    },
    areaServed: ['NP', 'BT', 'CN-Tibet'],
    serviceType: ['Luxury Travel', 'Private Tours', 'Hotel Booking'],
    parentOrganization: { '@id': 'https://nepalluxuryescapes.com/#organization' }
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://nepalluxuryescapes.com/#website',
    name: 'Nepal Luxury Escapes',
    alternateName: ['NLE', 'Nepal Luxury Escapes Tours'],
    url: 'https://nepalluxuryescapes.com/',
    publisher: { '@id': 'https://nepalluxuryescapes.com/#organization' },
    inLanguage: 'en',
    potentialAction: [{
      '@type': 'SearchAction',
      target: 'https://nepalluxuryescapes.com/?s={search_term_string}',
      // Google also accepts urlTemplate; target is fine
      'query-input': 'required name=search_term_string'
    }]
  };

  return (
    <>
      <meta property="og:site_name" content="Nepal Luxury Escapes" />
      <meta name="application-name" content="Nepal Luxury Escapes" />
      <meta name="apple-mobile-web-app-title" content="Nepal Luxury Escapes" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(travelAgency) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </>
  );
}
