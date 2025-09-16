'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { ArrowRight, Heart, Baby } from "lucide-react"

/**
 * Hero section component with rotating video backgrounds and primary CTA
 * Features 3-video carousel with smooth transitions
 */
const Hero = () => {
  const [currentVideo, setCurrentVideo] = useState(0)

  // Array of video filenames
  const videos = [
    'hero-background-1.mp4',
    'hero-background-2.mp4',
    'hero-background-3.mp4'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length)
    }, 8000) // Change video every 8 seconds

    return () => clearInterval(interval)
  }, [videos.length])

  const handleGetStarted = () => {
    const contactSection = document.querySelector('#contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      {/* Multiple Background Videos with Carousel */}
      {videos.map((video, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-2000 ${
            index === currentVideo ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload={index === 0 ? 'auto' : 'metadata'}
          >
            <source src={`/media/videos/${video}`} type="video/mp4" />
          </video>
        </div>
      ))}

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10" />

      {/* Video Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-3">
          {videos.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentVideo(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentVideo
                  ? 'bg-white scale-125'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Play video ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-4xl">
          {/* Hero Content - Updated for video background */}
          <div className="text-left">

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Early Intervention
              <span className="text-blue-200 block">
                Occupational Therapy in Your Home
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white mb-8 leading-relaxed max-w-3xl drop-shadow-md">
              Our licensed therapist team is here to help bring skilled occupational therapy interventions to your home,
              including generating the best set up for your child and to bridge the gap between clinic care and carryover
              to home using the parent-coaching model.
            </p>

            {/* Updated concerns callout for video background */}
            <div className="bg-white/95 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-8 max-w-2xl shadow-lg">
              <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                If you are concerned about your child's:
              </h3>
              <ul className="text-gray-700 space-y-2 text-left">
                <li>• <strong>Sensory processing needs</strong> - Supporting children ages 0-3 with sensory integration challenges</li>
                <li>• <strong>Emotional expression & communication</strong> - Helping toddlers express their emotions</li>
                <li>• <strong>Self-care independence</strong> - Building age-appropriate independence with daily tasks</li>
                <li>• <strong>Early fine motor skills</strong> - Developing foundational skills for future development</li>
              </ul>
            </div>


          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero