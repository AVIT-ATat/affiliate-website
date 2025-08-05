'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import services from '@/data/services'
import InquiryForm from '@/components/InquiryForm'
import Link from 'next/link'

// OLD SERVICES PAGE - Deprecated, hidden from navigation
// This page is no longer in use and should not be linked to.

export default function Services() {
  const [selectedService, setSelectedService] = useState(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [showInquiryForm, setShowInquiryForm] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => {
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  // Set initial selected service
  useEffect(() => {
    if (!selectedService && services.length > 0) {
      setSelectedService(services[0].title)
    }
  }, [])

  const currentService = services.find(s => s.title === selectedService)

  return (
    <div className="min-h-screen bg-white relative">
      <Navigation hideContact={true} />

      {/* Inquiry Form Modal Overlay */}
      {showInquiryForm && (
        <InquiryForm onClose={() => setShowInquiryForm(false)} />
      )}

      {/* Hero Section */}
      <div className="bg-primary text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Our Services
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Services Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        {isMobile ? (
          // Mobile View - Expandable Cards
          <div className="grid grid-cols-1 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer
                  ${selectedService === service.title ? 'ring-2 ring-primary' : ''}`}
                onClick={() => setSelectedService(
                  selectedService === service.title ? null : service.title
                )}
              >
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      {service.title === 'Social Media Management' ? (
  // Social media hashtag icon
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 10h10M7 14h10M9 6l-2 12M17 6l-2 12" />
  </svg>
) : (
  // Modern outlined dollar/money icon
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.343-4 3s1.79 3 4 3 4 1.343 4 3-1.79 3-4 3m0-12v2m0 10v2" />
  </svg>
)}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 ml-3">{service.title}</h3>
                  </div>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      selectedService === service.title ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                <AnimatePresence>
                  {selectedService === service.title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <ServiceContent service={service} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        ) : (
          // Desktop View - Left-Right Panel
          <div className="flex gap-8">
            {/* Left Panel - Service Selection */}
            <div className="w-1/3 bg-white rounded-xl shadow-lg p-6 h-fit sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-1">Our Service Offering</h2>
              <p className="text-sm text-gray-500 italic mb-6">
              Choose a goal to achieve:
              </p>
              <div className="flex flex-col gap-2">
                {services.map((service, index) => (
                  <motion.button
                    key={service.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.07 }}
                    onClick={() => setSelectedService(service.title)}
                    className={`flex items-center gap-3 px-5 py-4 rounded-lg transition-all duration-300 shadow-sm border border-gray-100
                      ${selectedService === service.title ? 'bg-primary text-white font-bold shadow-md' : 'bg-white text-gray-900 hover:bg-primary/10'}`}
                    aria-label={service.title}
                  >
                    <span className="inline-block">
                      {service.title === 'Social Media Management' ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 10h10M7 14h10M9 6l-2 12M17 6l-2 12" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-2.21 0-4 1.343-4 3s1.79 3 4 3 4 1.343 4 3-1.79 3-4 3m0-12v2m0 10v2" />
                        </svg>
                      )}
                    </span>
                    <span className="truncate">{service.title}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Right Panel - Service Details */}
            <div className="w-2/3">
              <AnimatePresence mode="wait">
                {currentService && (
                  <motion.div
                    key={currentService.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-xl shadow-lg"
                  >
                    <ServiceContent service={currentService} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's discuss how our services can help you achieve your business goals
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('toggle-inquiry-form'))}
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark transition-colors duration-300"
          >
            Let's Work Together
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </div>

      <Footer />
    </div>
  )
}

// Service Content Component
function ServiceContent({ service }) {
  return (
    <div>
      <div className="p-6">
        <h2 className="text-2xl font-bold text-primary mb-1">{service.title}</h2>
        <h3 className="text-md font-semibold text-gray-700 mb-4" style={{letterSpacing: '0.5px'}}>{service.formalTitle}</h3>
        <p className="text-gray-600 text-lg">{service.description}</p>
      </div>

      {/* ROI Section */}
      <div className="px-6 pb-6 border-t border-gray-100 pt-6 bg-gray-50">
        <h4 className="text-lg font-semibold text-primary mb-2">Value for Your Business</h4>
        <p className="text-gray-700">{service.roi}</p>
      </div>

      {/* Features Section */}
      <div className="px-6 pb-6 border-t border-gray-100 pt-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h4>
        <div className="grid grid-cols-1 gap-3">
          {service.details.slice(1).map((detail, idx) => (
            <div key={idx} className="flex items-start text-gray-700">
              <svg className="w-5 h-5 text-primary mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Information */}
      <div className="px-6 pb-6 border-t border-gray-100 pt-6 bg-gray-50">
        <div className="space-y-4">
          {service['expanded details']?.map((detail, idx) => (
            <div key={idx}>
              <div className="font-medium text-gray-900">{detail.split(':')[0]}</div>
              <div className="text-gray-600 mt-1">{detail.split(':')[1]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
