'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary/5">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">Oops!</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Something went wrong</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          We encountered an unexpected error. Please try again or contact us if the problem persists.
        </p>
        <div className="space-x-4">
          <button
            onClick={reset}
            className="inline-block bg-primary text-white px-6 py-3 rounded hover:bg-primary/90 transition-colors"
          >
            Try again
          </button>
          <Link 
            href="/" 
            className="inline-block border border-primary text-primary px-6 py-3 rounded hover:bg-primary hover:text-white transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}
