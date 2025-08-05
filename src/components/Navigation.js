'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // Navbar is hidden for 2s after mount, then follows scroll logic
  const [showNavbar, setShowNavbar] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [navReady, setNavReady] = useState(false) // disables scroll logic until true
  const pathname = usePathname()

  useEffect(() => {
    setNavReady(true);
    setShowNavbar(true);
  }, []);

  useEffect(() => {
    if (!navReady) return;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 10);
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastScrollY, navReady]);

  const navLinks = [
    { href: '/', label: 'Home', description: 'Return to Homepage' },
    { href: '/about', label: 'About Us', description: 'Learn About Avance IT' },
  ]

  const isHomePage = pathname === '/'

  return (
    <nav data-testid="nav-debug" className={`fixed w-full h-12 md:h-16 z-[999] transition-all duration-300 bg-black md:bg-transparent ${showNavbar ? 'translate-y-0' : '-translate-y-full'}` } style={{ background: undefined, backgroundColor: undefined }} >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12 md:h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 group"
          >
            <span className="text-lg font-bold tracking-tight text-white group-hover:text-white/90 transition-colors duration-300">
              AVANCE IT
            </span>
            <span className="hidden md:inline-block text-sm text-white/70">
              | Website Design
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative px-6 py-2 text-sm font-medium text-white hover:text-white transition-all duration-300 ${index === navLinks.length - 1 ? '' : 'border-r border-white/10'}`}
              >
                <span>{link.label}</span>
                <span className="absolute left-1/2 -translate-x-1/2 -bottom-4 text-[10px] font-normal opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-white/60">
                  {link.description}
                </span>
              </Link>
            ))}
            {/* Contact Us Button (Desktop Only) */}
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('openInquiryForm'))}
              className="ml-2 px-6 py-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white rounded-full text-sm font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400"
              style={{boxShadow: '0 2px 12px 0 rgba(49, 132, 253, 0.18)'}}
              type="button"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle mobile menu"
          >
            <svg
              className="w-6 h-6 transition-colors duration-300 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Right-Side Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black z-50 md:hidden"
              onClick={() => setIsOpen(false)}
              aria-label="Close mobile menu"
            />
            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ y: -40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-3 right-3 w-auto max-w-xs z-50 flex flex-col md:hidden shadow-2xl bg-black rounded-2xl border border-white/10 p-4"
              style={{ backgroundColor: 'black' }}
              aria-label="Mobile navigation drawer"
            >
              
              <nav className="flex flex-col items-center gap-4 bg-black" style={{ backgroundColor: 'black' }}>
                <div className="flex flex-col gap-2 flex-1 justify-center w-full">
                  <Link href="/" onClick={() => setIsOpen(false)} className="block py-2 px-2 rounded text-base font-light transition-colors text-center text-white hover:bg-white/10 tracking-wide">Home</Link>
                  <Link href="/about" onClick={() => setIsOpen(false)} className="block py-2 px-2 rounded text-base font-light transition-colors text-center text-white hover:bg-white/10 tracking-wide">About Us</Link>
                  <button
                    onClick={() => { setIsOpen(false); window.dispatchEvent(new CustomEvent('openInquiryForm')); }}
                    className="block w-full py-2 px-2 rounded text-base font-light transition-colors text-center text-white hover:bg-white/10 tracking-wide focus:outline-none"
                    style={{ background: 'none', boxShadow: 'none' }}
                    type="button"
                  >
                    Contact Us
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Subtle Integrated Promo Banner */}
      <div className="w-full flex justify-center items-center h-7 px-2 shadow-none rounded-b-lg"
        style={{ fontSize: '0.92rem', fontWeight: 500, letterSpacing: '0.01em', background: 'transparent' }}>
        <span className="flex items-center gap-2 text-white/80">
          <svg className="w-4 h-4 text-yellow-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
          </svg>
          <span><span className="font-bold text-yellow-300">Starting from $999.</span> Pay when satisfied.</span>
        </span>
      </div>
    </nav>
  )
}
