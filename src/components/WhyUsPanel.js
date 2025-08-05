'use client'

import { useState, useEffect } from 'react'
import { industryProcesses, transformationBenefits } from '@/data/possibilitiesData'
import { motion, AnimatePresence } from 'framer-motion'
import WhyUsIcon from './WhyUsIcon'

export default function WhyUsPanel() {
  const [selectedIndustry, setSelectedIndustry] = useState(Object.keys(industryProcesses)[0])
  const [isAnimating, setIsAnimating] = useState(false)

  const handleIndustryClick = (industry) => {
    setIsAnimating(true)
    setSelectedIndustry(industry)
  }

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(false), 500)
    return () => clearTimeout(timer)
  }, [selectedIndustry])

  return (
    <div className="py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-dark dark:text-secondary-light">
            The Art of What's Possible
          </h2>
          <p className="mt-4 text-xl text-white dark:text-gray-300 max-w-3xl mx-auto">
            Discover how we transform businesses through innovative technology solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Panel - Industry Tiles */}
          <div className="grid grid-cols-2 gap-4 h-fit">
            {Object.entries(industryProcesses).map(([key, industry]) => (
              <button
                key={key}
                onClick={() => handleIndustryClick(key)}
                className={`p-6 rounded-xl transition-all duration-300 relative ${
                  selectedIndustry === key
                    ? 'bg-primary text-white scale-105'
                    : 'text-gray-800 hover:scale-102 dark:text-gray-200'
                }`}
              >
                <h3 className="text-lg font-semibold mb-2 text-white">{industry.title}</h3>
                <div className="hidden md:block text-sm opacity-90 text-white">
                  {industry.processes.slice(0, 2).join(' • ')}
                </div>
                {industry.comingSoon && (
                  <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">
                    Coming Soon
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Right Panel - Sliding Content */}
          <div className="rounded-xl p-8 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndustry}
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-bold text-secondary-dark mb-4 dark:text-secondary-light">
                    {industryProcesses[selectedIndustry].title} Processes
                  </h3>
                  <ul className="grid grid-cols-2 gap-3">
                    {industryProcesses[selectedIndustry].processes.map((process, index) => (
                      <li
                        key={index}
                        className="flex items-center space-x-2 text-white dark:text-gray-300"
                      >
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        <span>{process}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-secondary-dark mb-4 dark:text-secondary-light">
                    Possibilities with IT
                  </h3>
                  <p className="text-white leading-relaxed dark:text-gray-300">
                    {industryProcesses[selectedIndustry].possibilities}
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-secondary-dark mb-4 dark:text-secondary-light">
                    Expected ROI
                  </h3>
                  <ul className="space-y-3">
                    {industryProcesses[selectedIndustry].roi.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center space-x-3 text-white dark:text-gray-300"
                      >
                        <svg
                          className="w-5 h-5 text-primary flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
