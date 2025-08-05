'use client'
import { useState, useRef, useEffect } from 'react'
import { services } from '@/data/services'
import ServiceIcon from './ServiceIcon'

export default function ServicesPanel() {
  const [expandedIndex, setExpandedIndex] = useState(null)
  const containerRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [showDetails, setShowDetails] = useState(false)

  const togglePanel = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null)
      setShowDetails(false)
    } else {
      setExpandedIndex(index)
      setShowDetails(false)
    }
    setActiveIndex(index)
    scrollToIndex(index)
  }

  const toggleDetails = (e, index) => {
    e.stopPropagation() // Prevent triggering the panel toggle
    if (expandedIndex === index) {
      setShowDetails(!showDetails)
    } else {
      setExpandedIndex(index)
      setShowDetails(true)
    }
  }

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100)
    updateArrowVisibility()
    window.addEventListener('resize', updateArrowVisibility)
    return () => window.removeEventListener('resize', updateArrowVisibility)
  }, [])

  const updateArrowVisibility = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current
      setShowLeftArrow(scrollLeft > 20)
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20)
      
      const cardWidth = window.innerWidth >= 640 ? 320 : 280
      const gap = 32
      const newIndex = Math.round(scrollLeft / (cardWidth + gap))
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < services.length) {
        setActiveIndex(newIndex)
      }
    }
  }

  const scrollToIndex = (index) => {
    if (containerRef.current) {
      const cardWidth = window.innerWidth >= 640 ? 320 : 280
      const gap = 32
      containerRef.current.scrollTo({
        left: index * (cardWidth + gap),
        behavior: 'smooth'
      })
      setActiveIndex(index)
    }
  }

  const handleTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe && activeIndex < services.length - 1) {
      scrollToIndex(activeIndex + 1)
    } else if (isRightSwipe && activeIndex > 0) {
      scrollToIndex(activeIndex - 1)
    }
  }

  return (
    <div className="bg-secondary-dark pb-24 sm:pb-48 pt-16 sm:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary">Our Services</h2>
          <div className="flex justify-center items-center gap-4 mt-6">
            <div className="flex gap-2 overflow-x-auto hide-scrollbar py-2">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToIndex(index)}
                  className={`transition-all duration-300 h-1.5 rounded-full ${
                    activeIndex === index 
                      ? 'w-8 bg-primary' 
                      : 'w-4 bg-white/20 hover:bg-white/30'
                  }`}
                  aria-label={`Go to service ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
        
        <div className="relative px-6 sm:px-8">
          {showLeftArrow && (
            <button
              onClick={() => scrollToIndex(activeIndex - 1)}
              className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition-all duration-300"
              aria-label="Previous service"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {showRightArrow && (
            <button
              onClick={() => scrollToIndex(activeIndex + 1)}
              className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition-all duration-300"
              aria-label="Next service"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <div
            ref={containerRef}
            className="overflow-x-auto pb-8 pt-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
            onScroll={updateArrowVisibility}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="flex gap-8">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="flex-none w-[280px] sm:w-[320px]"
                >
                  <div
                    className={`group relative h-full bg-white/5 rounded-xl p-8 cursor-pointer transition-all duration-300
                      hover:bg-white/10 hover:shadow-lg ${
                        expandedIndex === index ? 'bg-white/10' : ''
                      } flex flex-col min-h-[480px]`}
                    onClick={() => togglePanel(index)}
                  >
                    <div className="flex flex-col items-center mb-4">
                      <ServiceIcon name={service.icon} />
                      <h3 className="font-bold text-lg sm:text-xl text-primary mt-4 mb-1 text-center">
                        {service.title}
                      </h3>
                      <p className="text-xs text-white/60 font-semibold mb-2 text-center" style={{letterSpacing: '0.5px'}}>
                        {service.formalTitle}
                      </p>
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <p className="text-white/80 text-sm sm:text-base mb-4 transition-all duration-300">
                        {service.description}
                      </p>

                      {/* Quick Features List */}
                      <div className="space-y-2 text-white/70 text-sm">
                        {service.details.slice(1).map((detail, i) => (
                          <div key={i} className="flex items-center">
                            <svg className="w-3 h-3 mr-2 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* View Details Button - Always at bottom */}
                    <div className="mt-6">
                      <button
                        onClick={(e) => toggleDetails(e, index)}
                        className="w-full py-2 px-4 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-300 text-sm flex items-center justify-center gap-2"
                      >
                        <span>{showDetails && expandedIndex === index ? 'Hide Details' : 'View Details'}</span>
                        <svg 
                          className={`w-4 h-4 transition-transform duration-300 ${
                            showDetails && expandedIndex === index ? 'rotate-180' : ''
                          }`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {/* Expanded Details */}
                      {expandedIndex === index && (
                        <div className={`overflow-hidden transition-all duration-300 ${
                          showDetails ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                        }`}>
                          <div className="space-y-4 text-white/70 text-sm border-t border-white/10 pt-4">
                            {service['expanded details'].map((detail, i) => (
                              <div key={i} className="flex items-start">
                                <svg className="w-4 h-4 mr-2 mt-1 flex-shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                                </svg>
                                <span>{detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sm:hidden text-center mt-6">
            <div className="flex justify-center gap-2 mb-2">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToIndex(index)}
                  className={`transition-all duration-300 h-1 rounded-full ${
                    activeIndex === index 
                      ? 'w-6 bg-primary' 
                      : 'w-3 bg-white/20'
                  }`}
                  aria-label={`Go to service ${index + 1}`}
                />
              ))}
            </div>
            <span className="text-white/60 text-sm">
              {activeIndex + 1} / {services.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
