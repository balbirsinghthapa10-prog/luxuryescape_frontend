"use client"
import React, { useEffect } from 'react'
import { antic } from '@/utility/font'
import SharedTitle from '../SharedTitle'

const Featured = () => {
  useEffect(() => {
    // Load TripAdvisor widget script
    const script = document.createElement('script')
    script.src = 'https://www.jscache.com/wejs?wtype=selfserveprop&uniq=229&locationId=33067694&lang=en_US&rating=true&nreviews=4&writereviewlink=true&popIdx=true&iswide=true&border=false&display_version=2'
    script.async = true
    script.setAttribute('data-loadtrk', '')
    document.body.appendChild(script)

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector(`script[src*="jscache.com/wejs"]`)
      if (existingScript) {
        existingScript.remove()
      }
    }
  }, [])

  return (
    <section className="pb-16 bg-gradient-to-b from-stone-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <SharedTitle subtitle="Trusted By Travelers" title="Award-Winning Service" />
          <p className="text-stone-500 mt-4 max-w-2xl mx-auto text-sm lg:text-base">
            Discover why travelers from around the world choose Nepal Luxury Escapes 
            for their Himalayan adventures
          </p>
        </div>

        {/* Widget Container */}
        <div className="relative">
          {/* Decorative Elements */}
          <div className="absolute -top-6 -left-6 w-24 h-24 border-l-2 border-t-2 border-primary/30 hidden lg:block"></div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 border-r-2 border-b-2 border-primary/30 hidden lg:block"></div>
          
          {/* Main Card */}
          <div className="bg-white rounded-sm shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-8 lg:p-12 relative overflow-hidden">
            {/* Subtle Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E8B86D' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}
            ></div>

            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 relative">
              {/* Left Side - Branding */}
              <div className="flex-shrink-0 text-center lg:text-left">
                <div className="inline-flex items-center justify-center w-20 h-20 lg:w-28 lg:h-28 rounded-full bg-gradient-to-br from-[#00AF87] to-[#00574B] shadow-lg mb-4">
                  <svg className="w-10 h-10 lg:w-14 lg:h-14 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                  </svg>
                </div>
                <h3 className={`${antic.className} text-xl lg:text-2xl text-stone-800 mb-2`}>
                  TripAdvisor
                </h3>
                <div className="flex items-center justify-center lg:justify-start gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#00AF87]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-stone-500 text-sm mt-2">5.0 Excellence</p>
              </div>

              {/* Divider */}
              <div className="hidden lg:block w-[1px] h-32 bg-gradient-to-b from-transparent via-stone-200 to-transparent"></div>
              <div className="lg:hidden w-full h-[1px] bg-gradient-to-r from-transparent via-stone-200 to-transparent"></div>

              {/* Right Side - Widget */}
              <div className="flex-1 w-full">
                <div 
                  id="TA_selfserveprop229" 
                  className="TA_selfserveprop flex justify-center lg:justify-start"
                >
                  <ul id="AEmgeTIY4" className="TA_links Ru2GTAPg list-none p-0 m-0">
                    <li id="dX0pBaDJy" className="35pYLzJ5">
                      <a 
                        target="_blank" 
                        rel="noopener noreferrer"
                        href="https://www.tripadvisor.com/Attraction_Review-g315764-d33067694-Reviews-Nepal_Luxury_Escapes_Pvt_Ltd-Patan_Lalitpur_Kathmandu_Valley_Bagmati_Zone_Centra.html"
                        className="inline-block transition-transform hover:scale-105"
                      >
                        <img 
                          src="https://www.tripadvisor.com/img/cdsi/img2/branding/v2/Tripadvisor_lockup_horizontal_secondary_registered-11900-2.svg" 
                          alt="TripAdvisor"
                          className="h-8 lg:h-10"
                        />
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="text-center lg:text-left">
                    <p className={`${antic.className} text-2xl lg:text-3xl text-primary`}>500+</p>
                    <p className="text-stone-500 text-xs lg:text-sm">Happy Travelers</p>
                  </div>
                  <div className="text-center lg:text-left">
                    <p className={`${antic.className} text-2xl lg:text-3xl text-primary`}>100%</p>
                    <p className="text-stone-500 text-xs lg:text-sm">5-Star Reviews</p>
                  </div>
                  <div className="text-center lg:text-left">
                    <p className={`${antic.className} text-2xl lg:text-3xl text-primary`}>10+</p>
                    <p className="text-stone-500 text-xs lg:text-sm">Years Experience</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 pt-8 border-t border-stone-100 text-center relative z-10">
              <a 
                href="https://www.tripadvisor.com/Attraction_Review-g315764-d33067694-Reviews-Nepal_Luxury_Escapes_Pvt_Ltd-Patan_Lalitpur_Kathmandu_Valley_Bagmati_Zone_Centra.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-stone-600 hover:text-primary transition-colors group cursor-pointer"
              >
                <span className="text-sm">Read All Reviews on TripAdvisor</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-6 lg:gap-12">
          <div className="flex items-center gap-2 text-stone-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-xs uppercase tracking-wider">Verified Business</span>
          </div>
          <div className="flex items-center gap-2 text-stone-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs uppercase tracking-wider">Quick Response</span>
          </div>
          <div className="flex items-center gap-2 text-stone-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="text-xs uppercase tracking-wider">Traveler Favorite</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Featured
