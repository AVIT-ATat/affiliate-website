'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useScrollFollow } from '@/hooks/useScrollFollow'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
// import InquiryForm from '@/components/InquiryForm'
// import { useState, useEffect } from 'react'

const teamMembers = [
  {
    name: 'Edward Luu',
    role: 'Co-founder, Technical Director',
    title: 'Head of Solutions',
    image: '/about/edward.png',
    description: 'Edward is committed to helping businesses of all sizes thrive. He empowers SMBs with enterprise-grade technology and well-designed solutions, while also partnering with enterprise clients to deliver customized, scalable solutions that drive innovation and achieve measurable results.'
  },
  {
    name: 'Hyvhen Hang',
    role: 'Co-founder, Director',
    title: 'Head of Client Relations & Success',
    image: '/about/hyvhen.png',
    description: 'Hyvhen champions client success. He proactively engages with customers at key touchpoints, actively listening to feedback to drive continuous improvement and ensure solutions consistently exceed expectations.'
  },
  {
    name: 'Alan Tat',
    role: 'Co-founder, Director',
    title: 'Head of Sales & Client Engagement',
    image: '/about/alan.png',
    description: 'Alan drives client growth. He partners closely with clients to deeply understand their unique industry challenges, developing data-driven, tailored strategies that deliver sustainable growth and measurable results.'
  }
]

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

export default function AboutPage() {
  const y = useScrollFollow(0.13); // subtle lag


  return (
    <>
      <Navigation />

      <main className="relative pt-24 min-h-screen">
  {/* Background Image and Animated Blobs for About Page */}
  <div className="fixed top-0 left-0 w-screen h-screen z-0">
    <img src="/images/hero/hero.png" alt="About Us Background" className="w-screen h-screen object-cover object-center" />
    <div className="absolute inset-0 bg-black/60" aria-hidden="true"></div>
    {/* Animated Blurred Gradient Blobs Background */}
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Blob 1 */}
      <div
        className="absolute left-[-16vw] top-[-10vw] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-gradient-to-br from-blue-500 via-sky-400 to-cyan-300 opacity-40 blur-3xl rounded-full animate-blob1"
        style={{ animationDuration: '18s' }}
      />
      {/* Blob 2 */}
      <div
        className="absolute right-[-18vw] top-[20vw] w-[48vw] h-[48vw] max-w-[480px] max-h-[480px] bg-gradient-to-tl from-fuchsia-500 via-purple-400 to-indigo-400 opacity-30 blur-3xl rounded-full animate-blob2"
        style={{ animationDuration: '22s' }}
      />
      {/* Blob 3 */}
      <div
        className="absolute left-[10vw] bottom-[-14vw] w-[44vw] h-[44vw] max-w-[440px] max-h-[440px] bg-gradient-to-br from-amber-400 via-pink-400 to-rose-400 opacity-20 blur-3xl rounded-full animate-blob3"
        style={{ animationDuration: '26s' }}
      />
    </div>
  </div>
  {/* Content Wrapper with relative positioning and higher z-index */}
  <div className="relative z-10">
    {/* Hero Section */}
    <section className="relative py-40">
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      className="text-center mb-8 text-white"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
      <p className="text-xl max-w-2xl mx-auto mb-4">
        At Avance IT, we’re all about helping businesses grow and stand out online. Since launching in early 2025, we’ve been crafting smart, stylish websites and offering social media marketing and SEO services that actually get results.
      </p>
      <p className="text-xl max-w-2xl mx-auto">
        We take the time to understand what makes your business tick, then build digital solutions that bring your ideas to life. Whether you're just starting out or looking to level up your online presence, we're here to make the process simple, creative, and genuinely effective.
      </p>
    </motion.div>
  </div>
</section>

    <div className='flex justify-center mt-8 mb-8'>
      <motion.div
        className='h-0.5 bg-white rounded-full'
        initial={{ width: '0.5rem' }}
        whileInView={{ width: '48rem' }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
        style={{ borderRadius: '9999px' }}
        viewport={{ once: true, amount: 0.4 }}
      />
    </div>
    {/* Team Section */}
    <section className="py-16 sm:py-24 text-white">
      <motion.div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={fadeInUp.initial}
        animate={fadeInUp.animate}
        transition={fadeInUp.transition}
      >
        <motion.div 
          className="text-center mb-12"
          initial={fadeInUp.initial}
          animate={fadeInUp.animate}
          transition={fadeInUp.transition}
        >
          <h2 className="text-3xl font-bold mb-4">Meet the Founders</h2>
          <p className="text-xl max-w-2xl mx-auto">
            Meet the founders who drive our vision and ensure we deliver exceptional results.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8 sm:gap-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              className="bg-white/20 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 backdrop-blur-sm no-caret"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative h-[300px]">
                <img
                  src={member.image}
                  alt={`${member.name}, ${member.role}, Avance IT, Sydney web development and IT solutions` }
                  className="w-full h-full object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="font-medium mb-1">{member.role}</p>
                <p className="text-sm italic mb-3">{member.title}</p>
                <p>{member.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    {/* Get a Free Quote Button Section */}
    <div className="flex flex-col items-center justify-center py-12">
  
      <button
        onClick={() => {
          if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('openInquiryForm'));
          }
        }}
        className="w-auto max-w-xs mx-auto bg-blue-200 hover:bg-blue-100 text-blue-900 px-8 py-2 rounded-lg text-sm font-semibold transition-all duration-300"
      >
        Contact Us
      </button>
    </div>
    </section>
    </div>
  </main>
  <div className="relative z-20 bg-black bg-opacity-90 text-white">
  <Footer />
</div>
</>
  )
}
