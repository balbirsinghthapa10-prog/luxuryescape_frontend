import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found. Explore our luxury travel experiences in Nepal, Bhutan & Tibet.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary/5">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          The page you are looking for could not be found. It might have been moved, deleted, or you entered the wrong URL.
        </p>
        <div className="space-x-4">
          <Link 
            href="/" 
            className="inline-block bg-primary text-white px-6 py-3 rounded hover:bg-primary/90 transition-colors"
          >
            Go Home
          </Link>
          <Link 
            href="/tours" 
            className="inline-block border border-primary text-primary px-6 py-3 rounded hover:bg-primary hover:text-white transition-colors"
          >
            Explore Tours
          </Link>
        </div>
      </div>
    </div>
  )
}
