'use client'

import { useState, useEffect } from 'react'

const services = [
  {
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure tailored for small businesses',
    icon: '☁️'
  },
  {
    title: 'Cybersecurity',
    description: 'Enterprise-grade security protocols and monitoring',
    icon: '🔒'
  },
  {
    title: 'Digital Transformation',
    description: 'Modern solutions to digitize your business processes',
    icon: '🚀'
  },
  {
    title: 'IT Consulting',
    description: 'Strategic technology planning and implementation',
    icon: '💡'
  },
  {
    title: 'Managed Services',
    description: '24/7 IT support and infrastructure management',
    icon: '🔧'
  }
]

export default function ServicesCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % services.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % services.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length)
  }

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-secondary-dark">Our Services</h2>
        <div className="relative h-[300px] bg-white rounded-xl shadow-md overflow-hidden border border-secondary/20">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-secondary/10 text-secondary-dark hover:text-primary p-2 rounded-full shadow-md z-10 transition-all duration-200"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-secondary/10 text-secondary-dark hover:text-primary p-2 rounded-full shadow-md z-10 transition-all duration-200"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Slide Content */}
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="text-center">
              <div className="text-6xl mb-4">{services[currentSlide].icon}</div>
              <h3 className="text-2xl font-bold mb-4 text-secondary-dark">{services[currentSlide].title}</h3>
              <p className="text-secondary-dark/80 max-w-2xl mx-auto">{services[currentSlide].description}</p>
            </div>
          </div>

          {/* Dot Navigation */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentSlide 
                    ? 'bg-gradient-to-r from-gradient-start to-gradient-end'
                    : 'bg-secondary hover:bg-secondary-dark'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
