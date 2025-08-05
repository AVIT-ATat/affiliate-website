'use client'

import { useState, useEffect, useRef } from 'react'
import { industryProcesses, transformationBenefits } from '@/data/possibilitiesData'
import { motion, AnimatePresence } from 'framer-motion'

const IndustryTiles = ({ selectedIndustry, handleIndustryClick }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-fit">
      {Object.entries(industryProcesses).map(([key, industry]) => (
        <motion.button
          key={key}
          onClick={() => handleIndustryClick(key)}
          whileTap={{ scale: 0.98 }}
          className={`p-6 rounded-xl transition-all duration-300 relative ${
            selectedIndustry === key
              ? 'bg-primary text-white shadow-lg scale-105 border-2 border-primary'
              : 'bg-white text-gray-800 shadow-sm hover:shadow-md hover:scale-102 border border-gray-100'
          }`}
        >
          <h3 className="text-lg font-semibold mb-2">{industry.title}</h3>
          <div className="text-sm opacity-90">
            {industry.processes.slice(0, 2).join(' • ')}
          </div>
          {industry.comingSoon && (
            <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">
              Coming Soon
            </div>
          )}
        </motion.button>
      ))}
    </div>
  )
}

const SlidingContent = ({ selectedIndustry }) => {
  const contentRef = useRef(null)

  useEffect(() => {
    // Only scroll on mobile devices
    if (window.innerWidth < 640 && contentRef.current) {
      const yOffset = -20
      const element = contentRef.current
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      
      window.scrollTo({
        top: y,
        behavior: 'smooth'
      })
    }
  }, [selectedIndustry])

  const industry = industryProcesses[selectedIndustry]

  return (
    <motion.div 
      ref={contentRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
    >
      <div className="sm:hidden bg-primary text-white py-3 px-4 sticky top-0 z-10">
        <h3 className="text-lg font-semibold">{industry.title}</h3>
      </div>

      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndustry}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="hidden sm:block text-2xl font-bold text-secondary-dark mb-4">
                {industry.title} Processes
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {industry.processes.map((process, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-800">{process}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {industry.possibilities && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="p-4 bg-primary/5 rounded-lg border border-primary/10"
              >
                <p className="text-gray-700">{industry.possibilities}</p>
              </motion.div>
            )}

            {industry.roi && industry.roi.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-secondary-dark mb-3">ROI Metrics</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {industry.roi.map((metric, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center text-sm"
                    >
                      <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                      <span className="text-gray-700">{metric}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function PossibilitiesPanel() {
  const [selectedIndustry, setSelectedIndustry] = useState(Object.keys(industryProcesses)[0])
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('possibilities-panel')
    if (element) {
      observer.observe(element)
    }

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  return (
    <section id="possibilities-panel" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-dark">
            The Art of What's Possible
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how we transform businesses through innovative technology solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <IndustryTiles
            selectedIndustry={selectedIndustry}
            handleIndustryClick={setSelectedIndustry}
          />
          <SlidingContent selectedIndustry={selectedIndustry} />
        </div>
      </div>
    </section>
  )
}
