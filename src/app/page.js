'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import Navigation from '@/components/Navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollFollow } from '@/hooks/useScrollFollow'
import WhyUsPanel from '@/components/WhyUsPanel'
import InquiryForm from '@/components/InquiryForm'
import Footer from '@/components/Footer'
import services from '@/data/services'
import HeroCarousel from '@/components/HeroCarousel'

// FadeParagraphs component for graceful fade-in on scroll
function FadeParagraphs() {
  const [visible, setVisible] = useState([false, false, false, false]);
  const triggered = useRef(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      if (!sectionRef.current || triggered.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        triggered.current = true;
        setTimeout(() => setVisible(v => [true, v[1], v[2], v[3]]), 200);
        setTimeout(() => setVisible(v => [v[0], true, v[2], v[3]]), 700);
        setTimeout(() => setVisible(v => [v[0], v[1], true, v[3]]), 1300);
        setTimeout(() => setVisible(v => [v[0], v[1], v[2], true]), 2200);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Responsive two-column layout: text left, image right
  return (
    <section
  ref={sectionRef}
  className="min-h-[2000px] w-full overflow-hidden flex flex-col md:flex-row items-center justify-center pt-2 pb-4 md:pt-8 md:pb-12 px-4 md:px-12 gap-2 md:gap-16"
  aria-labelledby="who-we-are-heading"
>
  {/* Text Column */}
  <div className="flex-1 flex flex-col justify-center items-start text-left max-w-xl w-full">
    <h1 id="who-we-are-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4 md:mb-8">
      Leading Web Design & SEO Agency in Australia
    </h1>
    <p
      className={`text-xl text-white mb-3 md:mb-6 transition-opacity duration-700 ease-out ${visible[0] ? 'opacity-100' : 'opacity-0'}`}
      aria-hidden={!visible[0]}
    >
      <span className="font-semibold text-white">At Avance IT</span>, we specialize in high-performance web design, web development, and SEO services for Australian businesses. Our team delivers professional, high-quality websites in a fraction of the time industry standards demand—delivering results in days rather than weeks or months.
    </p>
    <p
      className={`text-xl text-white mb-3 md:mb-6 transition-opacity duration-700 ease-out ${visible[1] ? 'opacity-100' : 'opacity-0'}`}
      aria-hidden={!visible[1]}
    >
      No matter your business size or industry, we have the right technology and SEO expertise to help you succeed online. We build fast, modern websites that rank on Google and drive real results.
    </p>
  </div>
  {/* Image Column */}
  <div className="flex-1 w-full flex justify-center items-center">
    {/* Dynamic Hero Image Carousel */}
    <div className={`w-full max-w-md md:max-w-lg lg:max-w-xl transition-opacity duration-1000 ease-in-out ${visible[2] ? 'opacity-100' : 'opacity-0'}`}>
      <HeroCarousel />
      <div className="mt-4 flex gap-4">
        <Link href="/about" className="text-blue-400 underline hover:text-blue-600 font-medium">About Us</Link>
        <Link href="/services" className="text-blue-400 underline hover:text-blue-600 font-medium">Our Services</Link>
      </div>
    </div>
  </div>
</section>

  );
}

// --- Carousel component for Wisteria Events Showcase ---

function WisteriaCarousel() {
  const uniqueImages = [
    '/images/spotlight/2.png',
    '/images/spotlight/Screenshot 2025-07-15 195658.png',
    '/images/spotlight/Screenshot 2025-07-15 200026.png',
    '/images/spotlight/Screenshot 2025-07-15 200053.png',
    '/images/spotlight/Screenshot 2025-07-15 200121.png',
    '/images/spotlight/Screenshot 2025-07-15 200213.png',
    '/images/spotlight/Screenshot 2025-07-15 200326.png',
  ];
  // Duplicate for seamless scroll
  const images = [...uniqueImages, ...uniqueImages];
  const [offset, setOffset] = useState(0);
  const [overlayImg, setOverlayImg] = useState(null);
  const speed = 1.2; // px per frame (tweak for desired speed)
  const imgWidth = 420; // px, image+gap
  const uniqueCount = uniqueImages.length;
  const totalWidth = imgWidth * uniqueCount;
  const frameRef = useRef();

  useEffect(() => {
    let running = true;
    function animate() {
      setOffset(o => {
        let next = o + speed;
        // When we've scrolled into the duplicate set, reset to the equivalent spot in the first set
        if (next >= totalWidth) {
          // Instantly reset to the equivalent position in the first set
          return next - totalWidth;
        }
        return next;
      });
      if (running) frameRef.current = requestAnimationFrame(animate);
    }
    frameRef.current = requestAnimationFrame(animate);
    return () => {
      running = false;
      cancelAnimationFrame(frameRef.current);
    };
  }, [totalWidth, speed]);

  useEffect(() => {
    if (overlayImg) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [overlayImg]);

  return (
    <>
      <div className="overflow-hidden w-full max-w-[1260px] h-[240px] flex items-center relative">
        <div
          className="flex gap-4"
          style={{
            transform: `translateX(-${offset}px)`,
            width: `${imgWidth * images.length}px`,
            transition: 'none',
          }}
        >
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Wisteria Events Showcase ${i+1}`}
              className="rounded-xl border border-gray-200 shadow-sm w-[400px] h-[240px] object-cover cursor-pointer hover:scale-105 transition-transform duration-200"
              draggable="false"
              style={{ userSelect: 'none', pointerEvents: 'auto' }}
              onClick={() => setOverlayImg(src)}
            />
          ))}
        </div>
      </div>
      <AnimatePresence>
        {overlayImg && (
          <motion.div
            key="overlay-bg"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setOverlayImg(null)}
          >
            <div
              className="absolute top-6 right-8 text-white text-3xl font-bold cursor-pointer select-none z-60"
              onClick={e => {
                e.stopPropagation();
                setOverlayImg(null);
              }}
              aria-label="Close"
              role="button"
            >
              &times;
            </div>
            <motion.img
              key={overlayImg}
              src={overlayImg}
              alt="Spotlight enlarged preview"
              className="max-w-[90vw] max-h-[80vh] rounded-2xl shadow-2xl border-4 border-white z-50"
              style={{ objectFit: 'contain' }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22, duration: 0.38 }}
              onClick={e => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Home() {
  // Hydration-safe mount state
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  // Animation states for staged intro
  const [showIntro, setShowIntro] = useState(true);
  const [showHeroContent, setShowHeroContent] = useState(false);
  const y = useScrollFollow(0.13); // subtle lag

  // Track viewport size for fullscreen blob background
  const [viewport, setViewport] = useState({ width: typeof window !== 'undefined' ? window.innerWidth : 1920, height: typeof window !== 'undefined' ? window.innerHeight : 1080 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  useEffect(() => {
    function handleResize() {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
      setIsFullscreen(!!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement));
    }
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    window.addEventListener('fullscreenchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      window.removeEventListener('fullscreenchange', handleResize);
    };
  }, []);
  // Animation states for staged intro
  
  const [isVisible, setIsVisible] = useState(false)
  const [selectedCard, setSelectedCard] = useState(null);
  const [showHowWeCanHelp, setShowHowWeCanHelp] = useState(false);
  const videoRef = useRef(null);

  // Animated 'Get a Free Quote' logic
  const quoteText = "Get a Free Quote";
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(i => (i + 1) % quoteText.length);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Set playbackRate to 0.5 for slow motion
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  // Disable scroll during intro/heading transition
  useEffect(() => {
    if (showIntro || !showHeroContent) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    };
  }, [showIntro, showHeroContent]);



  useEffect(() => {
    // Prevent browser from restoring scroll position
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // Scroll to top after layout
    setTimeout(() => window.scrollTo(0, 0), 1);
    // Start intro animation
    const timer = setTimeout(() => {
      setShowIntro(false);
      setTimeout(() => {
        setShowHeroContent(true);
        setShowHowWeCanHelp(true);
      }, 1700); // Show hero content and then divider/section after heading transition completes
    }, 1000); // Show heading for 1s
    return () => clearTimeout(timer);
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Intro Overlay: Only show at launch */}
       {showIntro && (
         <motion.div
           initial={false}
           animate={false}
           className="fixed inset-0 z-[999] flex items-center justify-center"
         >
           <motion.h1
             layoutId="avance-heading"
             initial={{ y: 0, opacity: 1 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ duration: 1.7, ease: [0.77, 0, 0.175, 1] }}
             className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white drop-shadow-2xl select-none uppercase"
  
           >
             AVANCE IT
           </motion.h1>
         </motion.div>
       )}

      {/* Background Image and Overlay for Entire Home Page */}
      {mounted && (
        <div className="fixed inset-0 z-0" style={{ width: viewport.width, height: viewport.height }}>
          <img src="/images/hero/hero.png" alt="Hero Background" className="fixed inset-0 object-cover object-right" style={{ width: viewport.width, height: viewport.height }} />
          <div className="fixed inset-0 bg-black/60" aria-hidden="true" style={{ width: viewport.width, height: viewport.height }}></div>
          {/* Animated Blurred Gradient Blobs Background - now for the whole page */}
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" style={{ width: viewport.width, height: viewport.height }}>
            {/* Blob 1 */}
            <div
              className={`absolute left-[-16vw] top-[-10vw] ${isFullscreen ? 'w-[180vw] h-[180vw] max-w-[3200px] max-h-[3200px]' : 'w-[60vw] h-[60vw] max-w-[600px] max-h-[600px]'} bg-gradient-to-br from-blue-500 via-sky-400 to-cyan-300 opacity-40 blur-3xl rounded-full animate-blob1`}
              style={{ animationDuration: '18s' }}
            />
            {/* Blob 2 */}
            <div
              className={`absolute right-[-18vw] top-[20vw] ${isFullscreen ? 'w-[72vw] h-[72vw] max-w-[1280px] max-h-[1280px]' : 'w-[48vw] h-[48vw] max-w-[480px] max-h-[480px]'} bg-gradient-to-tl from-fuchsia-500 via-purple-400 to-indigo-400 opacity-30 blur-3xl rounded-full animate-blob2`}
              style={{ animationDuration: '22s' }}
            />
            {/* Blob 3 */}
            <div
              className={`absolute left-[10vw] bottom-[-14vw] ${isFullscreen ? 'w-[64vw] h-[64vw] max-w-[1100px] max-h-[1100px]' : 'w-[44vw] h-[44vw] max-w-[440px] max-h-[440px]'} bg-gradient-to-br from-amber-400 via-pink-400 to-rose-400 opacity-20 blur-3xl rounded-full animate-blob3`}
              style={{ animationDuration: '26s' }}
            />
          </div>
        </div>
      )}
      <div className="relative z-10">
         {showHeroContent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
              className="fixed top-0 left-0 w-full z-50"
            >
              <Navigation />
            </motion.div>
          )}
       {/* Hero Section */}
      <motion.section
        className="relative flex items-center justify-center overflow-hidden min-h-[900px] h-[900px] md:min-h-[800px] md:h-[800px] w-full max-w-7xl mx-auto p-0 pt-12 md:pt-0"
        initial={showHeroContent ? { opacity: 0, y: 40 } : false}
        animate={showHeroContent ? { opacity: 1, y: 0 } : false}
        transition={{ duration: 0.8, delay: showHeroContent ? 0.05 : 0, ease: 'easeOut' }}
      >
    {/* Centered AVANCE IT Heading */}
    {/* Centered AVANCE IT Heading (only after intro) */}
    {!showIntro && (
      <div className="absolute top-36 md:top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center z-20 pointer-events-none">
         <motion.h1
          layoutId="avance-heading"
          initial={false}
          animate={{ y: 0 }}
          transition={{ duration: 1.7, ease: [0.77, 0, 0.175, 1] }}
           className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white drop-shadow-xl select-none uppercase"
        >
          AVANCE IT
        </motion.h1>
      </div>
    )}
  {/* Hero Content */}
  <AnimatePresence>
    {showHeroContent && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <div className="relative w-full flex justify-center items-center z-20 mt-32">
          <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl md:max-w-7xl px-4 md:px-8 py-12 md:py-16 rounded-2xl gap-8 mt-32 md:mt-16">
            {/* Left: Text Content */}
            <div className="w-full md:w-2/3 lg:w-1/2 text-left mt-18 md:mt-12">
              <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold mb-3 edge-hero-white">
                Professional Web Design <span className="block text-white mt-2">For Businesses Of All Sizes</span>
              </h1>
              <p className="text-sm md:text-base mb-5 text-gray-100 mt-6 md:mt-0 md:text-center md:mx-auto">Grow your business with a modern, high-performing website. We create stunning, responsive web designs tailored to your unique needs—whether you're a startup, small business, or established enterprise.</p>
              <div className="flex flex-col items-start sm:items-start gap-2 mb-2">
                <span className="text-2xl font-extrabold text-white tracking-tight font-sans drop-shadow-sm flex">
                  {quoteText.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      animate={i === activeIndex ? { y: [0, -14, 0] } : { y: 0 }}
                      transition={{
                        duration: 0.38,
                        ease: "easeInOut"
                      }}
                      className={char === " " ? "mx-1" : ""}
                      style={{ display: char === " " ? "inline-block" : undefined }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </div>
              <div className="flex flex-col items-start sm:flex-row sm:items-center gap-4 sm:mb-8">
  <button
    onClick={() => {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('openInquiryForm'));
      }
    }}
    className="bg-blue-200 hover:bg-blue-100 text-blue-900 px-6 py-2 rounded-md text-sm font-semibold transition-all duration-300 min-w-[130px] max-w-[180px] w-auto sm:w-auto"
  >
    Get Started
  </button>
</div>
</div>
            {/* Mobile: Carousel below Get Started button */}
            <div className="block md:hidden w-full mt-0 mb-4 px-2">
              <div className="w-full max-w-full mx-auto rounded-xl min-h-[420px]">
                <HeroCarousel />
              </div>
            </div>
            {/* Right: Hero Side Image */}
            <div className="hidden md:flex w-full md:w-1/3 lg:w-2/5 justify-center items-center mt-8 md:mt-0 mr-0 md:mr-[-62px] lg:mr-[-1px]">
              <div className="w-full max-w-[32.5rem] lg:max-w-[37.5rem] rounded-xl">
                <HeroCarousel />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
      </motion.section>

      {/* Animated Divider */}
      <motion.div
        className='flex justify-center mt-8 mb-8'
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <motion.div
          className='h-0.5 bg-white rounded-full'
          initial={{ width: '0.5rem' }}
          animate={{ width: '48rem' }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
          style={{ borderRadius: '9999px' }}
        />
      </motion.div>
      {showHowWeCanHelp && (
          <motion.section
            className="py-16 md:py-20 px-4 flex justify-center items-center text-white"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          >
            <div className="max-w-6xl mx-auto w-full">
              <motion.h2
                className="text-3xl sm:text-4xl font-bold mb-4 text-center text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                How We Can Help
              </motion.h2>
              <motion.p
                className="text-lg mb-10 text-center max-w-2xl mx-auto text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                Explore the range of services we offer to support your online presence
              </motion.p>
              <div className="flex flex-col gap-4 sm:grid sm:grid-cols-2 md:grid-cols-3 md:gap-8 text-white">
            { [0, 1, 2].map(idx => {
              if (idx === 0) {
                // Website Design card
                return (
                  <div
                    key="website-design"
                    className="perspective"
                    style={{ perspective: '1200px' }}
                  >
                    <div
                      className={`relative w-full h-full transition-transform duration-500 transform ${selectedCard === 0 ? 'rotate-y-180' : ''}`}
                      style={{ transformStyle: 'preserve-3d', minHeight: '240px' }}
                      onClick={() => setSelectedCard(selectedCard === 0 ? null : 0)}
                    >
                      {/* Front Side */}
                      <div className="relative flex flex-col items-start text-left p-3 sm:p-4 md:p-8 rounded-2xl   hover:-translate-y-1 transition-all duration-200 backface-hidden w-full max-w-full min-h-[250px] sm:min-h-0 md:min-h-[390px] flex-1" style={{ backfaceVisibility: 'hidden' }}>
                        <div className="flex-1 w-full flex flex-col">
                          <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 sm:mb-3">Website Design</h3>
                          <p className="text-xs sm:text-sm md:text-base text-white mb-2 sm:mb-4 break-words overflow-hidden">Whether you need a brand new website or want to refresh an existing one, we deliver modern, responsive designs that elevate your business and engage your audience from the very first impression.</p>
                          <ul className="list-disc list-inside space-y-1 text-white text-xs sm:text-sm mb-2 break-words">
                            <li>Custom, mobile-friendly designs</li>
                            <li>Fast turnaround—days, not weeks</li>
                            <li>Conversion-focused layouts</li>
                          </ul>
                        </div>
                        <div className="absolute left-0 bottom-0 w-full px-8 pb-6 flex items-center justify-between cursor-pointer group">
                          <span className="text-white font-semibold group-hover:underline transition-all duration-150">See how this helps your business</span>
                          <svg className="w-6 h-6 ml-2 text-white group-hover:translate-x-1 transition-transform duration-150" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                        </div>
                      </div>
            {/* Back Side */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 rounded-2xl  shadow-lg bg-gradient-to-br from-primary to-primary-dark text-white rotate-y-180 backface-hidden md:min-h-[390px] flex-1" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
              <p className="text-lg text-center font-medium">
              A professionally designed, mobile-friendly website enhances your brand’s credibility, attracts and retains customers, and turns visitors into leads—fast. With our quick turnaround and focus on user experience, your business stays ahead of the competition and leaves a lasting impression.  </p>
            </div>
                    </div>
                  </div>
                );
              } else if (idx === 1) {
                // SEO Implementation card
                return (
                  <div
                    key="seo"
                    className="perspective"
                    style={{ perspective: '1200px' }}
                  >
                    <div
                      className={`relative w-full h-full transition-transform duration-500 transform ${selectedCard === 1 ? 'rotate-y-180' : ''}`}
                      style={{ transformStyle: 'preserve-3d', minHeight: '240px' }}
                      onClick={() => setSelectedCard(selectedCard === 1 ? null : 1)}
                    >
                      {/* Front Side */}
                      <div className="relative flex flex-col items-start text-left p-3 sm:p-4 md:p-8 rounded-2xl   hover:-translate-y-1 transition-all duration-200 backface-hidden w-full max-w-full min-h-[250px] sm:min-h-0 md:min-h-[390px] flex-1" style={{ backfaceVisibility: 'hidden' }}>
                        <div className="flex-1 w-full flex flex-col">
                          <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 sm:mb-3">SEO Implementation & Optimisation</h3>
                          <p className="text-xs sm:text-sm md:text-base text-white mb-2 sm:mb-4 break-words overflow-hidden">Get found online and climb the search rankings. We implement best-practice SEO from day one and continually optimise your site to drive more organic traffic and deliver measurable results.</p>
                          <ul className="list-disc list-inside space-y-1 text-white text-xs sm:text-sm mb-2 break-words">
                            <li>On-page & technical SEO</li>
                            <li>Keyword research & strategy</li>
                            <li>Performance and analytics tracking</li>
                          </ul>
                        </div>
                        <div className="absolute left-0 bottom-0 w-full px-8 pb-6 flex items-center justify-between cursor-pointer group">
                          <span className="text-white font-semibold group-hover:underline transition-all duration-150">See how this helps your business</span>
                          <svg className="w-6 h-6 ml-2 text-white group-hover:translate-x-1 transition-transform duration-150" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                        </div>
                      </div>
{/* Back Side */}
<div className="absolute inset-0 flex flex-col items-center justify-center p-8 rounded-2xl  shadow-lg bg-gradient-to-br from-primary to-primary-dark text-white rotate-y-180 backface-hidden md:min-h-[390px] flex-1" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
  <p className="text-lg text-center font-medium">
  Strong SEO ensures your business is easily found online by the right audience. By optimising your website from the ground up and tracking performance, we help increase visibility, drive consistent organic traffic, and boost long-term growth without relying solely on paid ads.  </p>
</div>
                    </div>
                  </div>
                );
              } else {
                // Third card: Social Media Management
                return (
                  <div
                    key="social-media-management"
                    className="perspective"
                    style={{ perspective: '1200px' }}
                  >
                    <div
                      className={`relative w-full h-full transition-transform duration-500 transform ${selectedCard === 2 ? 'rotate-y-180' : ''}`}
                      style={{ transformStyle: 'preserve-3d', minHeight: '240px' }}
                      onClick={() => setSelectedCard(selectedCard === 2 ? null : 2)}
                    >
                      {/* Front Side */}
                      <div className="relative flex flex-col items-start text-left p-3 sm:p-4 md:p-8 rounded-2xl   hover:-translate-y-1 transition-all duration-200 backface-hidden w-full max-w-full min-h-[250px] sm:min-h-0 md:min-h-[390px] flex-1" style={{ backfaceVisibility: 'hidden' }}>
                        <div className="flex-1 w-full flex flex-col">
                          <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 sm:mb-3">Social Media Management</h3>
                          <p className="text-xs sm:text-sm md:text-base text-white mb-2 sm:mb-4 break-words overflow-hidden">Grow your brand and engage your audience across every platform. We handle your social media presence, create compelling content, and build authentic connections with your customers.</p>
                          <ul className="list-disc list-inside space-y-1 text-white text-xs sm:text-sm mb-2 break-words">
                            <li>Content creation & scheduling</li>
                            <li>Community engagement</li>
                            <li>Brand consistency across channels</li>
                          </ul>
                        </div>
                        <div className="absolute left-0 bottom-0 w-full px-8 pb-6 flex items-center justify-between cursor-pointer group">
                          <span className="text-white font-semibold group-hover:underline transition-all duration-150">See how this helps your business</span>
                          <svg className="w-6 h-6 ml-2 text-white group-hover:translate-x-1 transition-transform duration-150" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                        </div>
                      </div>
                      {/* Back Side */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-8 rounded-2xl  shadow-lg bg-gradient-to-br from-primary to-primary-dark text-white rotate-y-180 backface-hidden md:min-h-[390px] flex-1" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                        <p className="text-lg text-center font-medium">
                          Effective social media management builds trust, boosts brand awareness, and keeps your audience engaged. By consistently delivering relevant content and managing interactions across platforms, we help you grow a loyal following and turn followers into customers.
                        </p>
                      </div>
                    </div>
                  </div>
                );
              }
            })}
           </div>
        </div>
      </motion.section>
      )
    }

    {/* Divider: How We Can Help → Why Choose Us */}
    {showHeroContent && (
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
    )}


      {/* Why Choose Us Section */}
      <motion.section
        className="py-16 md:py-20 px-4 flex justify-center items-center"
        initial={{ opacity: 0, y: 40 }}
        animate={showHeroContent ? { opacity: 1, y: 0, pointerEvents: 'auto' } : { opacity: 0, y: 40, pointerEvents: 'none' }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
        style={{ minHeight: '240px' }}
      >
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-center">Why Choose Us</h2>
<p className="text-lg text-white mb-10 text-center max-w-2xl mx-auto">We’re a small, professional team with the skills and dedication to deliver high-quality websites that exceed expectations.</p>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 divide-x divide-y divide-gray-200 sm:rounded-2xl overflow-hidden border-none sm:border-none">
            {/* Card 1 */}
            <div
              className="flex flex-col items-start text-left p-2 sm:p-4 md:p-8 rounded-2xl border-t border-l border-white hover:-translate-y-1 transition-all duration-200 bg-transparent min-h-[90px] sm:min-h-[130px] md:min-h-[180px]"
            >
              <svg className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 text-white mb-1 sm:mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48">
  <rect x="6" y="14" width="36" height="20" rx="4" stroke="currentColor" strokeWidth="2.5" fill="none" />
  <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
  <path d="M19 24c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5-5-2.24-5-5zm5-2v4m0 0h2m-2 0h-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
</svg>
              <h3 className="text-xs sm:text-lg font-bold text-white mb-1 sm:mb-4 tracking-wide">No Upfront Cost & Affordable Pricing</h3>
              <p className="hidden sm:block text-white">Get started with your website project without any initial payment. Our pricing stays well below typical market rates—giving small businesses a budget-friendly way to get online with confidence.</p>
            </div>
            {/* Card 2 */}
            <div
              className="flex flex-col items-start text-left p-2 sm:p-4 md:p-8 rounded-2xl border-t border-l border-white hover:-translate-y-1 transition-all duration-200 bg-transparent min-h-[90px] sm:min-h-[130px] md:min-h-[180px]"
            >
              <svg className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 text-white mb-1 sm:mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <h3 className="text-xs sm:text-lg font-bold text-white mb-1 sm:mb-4 tracking-wide">Websites Launch Within Two Weeks</h3>
              <p className="hidden sm:block text-white">We deliver most websites within a two-week timeframe, provided all necessary content is supplied promptly. Enjoy a fast, efficient project turnaround.</p>
            </div>
            {/* Card 3 */}
            <div
              className="flex flex-col items-start text-left p-2 sm:p-4 md:p-8 rounded-2xl border-t border-l border-white hover:-translate-y-1 transition-all duration-200 bg-transparent min-h-[90px] sm:min-h-[130px] md:min-h-[180px]"
            >
              <svg className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 text-white mb-1 sm:mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <h3 className="text-xs sm:text-lg font-bold text-white mb-1 sm:mb-4 tracking-wide">Professional & Reliable</h3>
              <p className="hidden sm:block text-white">Our team is committed to professionalism and reliability, ensuring your project is handled with care, expertise, and clear communication at every step.</p>
            </div>
            {/* Card 4 */}
            <div
              className="flex flex-col items-start text-left p-2 sm:p-4 md:p-8 rounded-2xl border-t border-l border-white hover:-translate-y-1 transition-all duration-200 bg-transparent min-h-[90px] sm:min-h-[130px] md:min-h-[180px]"
            >
              <svg className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 text-white mb-1 sm:mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" /></svg>
              <h3 className="text-xs sm:text-lg font-bold text-white mb-1 sm:mb-4 tracking-wide">Understanding of Business Needs</h3>
              <p className="hidden sm:block text-white">We take the time to understand your unique business goals and tailor our solutions to help you achieve real results online.</p>
            </div>
            {/* Card 5 */}
            <div
              className="flex flex-col items-start text-left p-2 sm:p-4 md:p-8 rounded-2xl border-t border-l border-white hover:-translate-y-1 transition-all duration-200 bg-transparent min-h-[90px] sm:min-h-[130px] md:min-h-[180px]"
            >
              <svg className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 text-white mb-1 sm:mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m9-5a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              <h3 className="text-xs sm:text-lg font-bold text-white mb-1 sm:mb-4 tracking-wide">Easy to Work With</h3>
              <p className="hidden sm:block text-white">We make the website process smooth and stress-free, providing clear guidance, friendly support, and flexible collaboration throughout.</p>
            </div>
            {/* Card 6 */}
            <div
              className="flex flex-col items-start text-left p-2 sm:p-4 md:p-8 rounded-2xl border-t border-l border-white hover:-translate-y-1 transition-all duration-200 bg-transparent min-h-[90px] sm:min-h-[130px] md:min-h-[180px]"
            >
              <svg className="w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 text-white mb-1 sm:mb-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.716 3 6V5z" /></svg>
              <h3 className="text-xs sm:text-lg font-bold text-white mb-1 sm:mb-4 tracking-wide">End to End Support (Ongoing)</h3>
              <p className="hidden sm:block text-white">Our relationship doesn’t end at launch. We offer ongoing support and guidance to help your website grow and succeed long after it goes live</p>
            </div>
          </div>
        </div>
      </motion.section>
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

      {/* SECTION 4: Preview Your Website On Any Device */}
<section className="w-full  flex flex-col items-center justify-center py-16 md:py-20 relative z-20 font-inter" aria-label="Device Section">
  <div className="max-w-3xl w-full text-center mb-12 px-4">
    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-center">Preview Your Website On Any Device</h2>
    <p className="text-lg text-white mb-10 text-center max-w-2xl mx-auto">See how your new website will look on both desktop and mobile. The devices below act as live samples, showcasing your site in action!</p>
  </div>
  <div className="flex flex-col md:flex-row justify-center items-center w-full gap-2">
  {/* iPad Device Mockup with Media Slot */}
  <motion.div
    initial={{ y: 0 }}
    animate={{ y: [0, -10, 0, 10, 0] }}
    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    className="relative flex items-center justify-center w-full max-w-[20rem] aspect-[17/22] mb-0"
  >
    {/* iPad Border SVG - acts as device frame */}
    <svg viewBox="0 0 340 440" className="absolute inset-0 w-full h-full z-10 pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer iPad Pro 13-inch frame with thin bezel */}
      <rect x="8" y="8" width="324" height="424" rx="38" fill="#222" stroke="#bbb" strokeWidth="2"/>
      {/* Inner screen area for modern iPad Pro (very thin bezel) */}
      <rect x="22" y="22" width="296" height="396" rx="28" fill="#23272F"/>
      {/* Camera (centered, top) */}
      <rect x="160" y="16" width="20" height="6" rx="3" fill="#444"/>
    </svg>
    {/* Media slot in the iPad screen */}
    <div className="absolute left-[7%] top-[7%] w-[86%] h-[86%] rounded-3xl overflow-hidden z-20 shadow-inner border-4 border-black flex items-center justify-center bg-black">
      {/* Preview image - user screenshot */}
      <img
        src="/images/ipad/Screenshot 2025-07-01 211636.png"
        alt="iPad Website Screenshot Preview"
        className="w-full h-full object-cover"
        style={{ borderRadius: '1.5rem' }}
      />
    </div>
  </motion.div>
    {/* Laptop and iPhone group */}
  <div className="flex flex-col md:flex-row items-center w-full max-w-[40rem] gap-4">
    {/* Laptop Device Mockup with Media Slot */}
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: [0, 12, 0, -12, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      className="relative flex items-center justify-center w-full max-w-[40.7rem] aspect-[16/10]"
    >
      {/* Laptop Border SVG */}
      <svg viewBox="0 0 640 400" className="absolute inset-0 w-full h-full z-10 pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Laptop body */}
        <rect x="20" y="20" width="600" height="340" rx="18" fill="#222" stroke="#bbb" strokeWidth="2"/>
        {/* Laptop screen area */}
        <rect x="40" y="40" width="560" height="300" rx="10" fill="#23272F"/>
        {/* Camera dot */}
        <circle cx="320" cy="34" r="4" fill="#444"/>
        {/* Laptop base (keyboard) */}
        <rect x="0" y="360" width="640" height="28" rx="6" fill="#222" stroke="#bbb" strokeWidth="1.5"/>
        {/* Trackpad */}
        <rect x="295" y="370" width="50" height="10" rx="2" fill="#444"/>
      </svg>
      {/* Media slot in the laptop screen */}
      <div className="absolute left-[6.25%] top-[10%] w-[87.5%] h-[75%] rounded-lg overflow-hidden z-20 shadow-inner border-4 border-black flex items-center justify-center bg-black">
        {/* Preview image - user screenshot */}
        <img
          src="/images/laptop/Screenshot 2025-07-27 114204.png"
          alt="Laptop Website Screenshot Preview"
          className="w-full h-full object-cover"
          style={{ borderRadius: '0.5rem', objectPosition: 'top' }}
        />
      </div>
    </motion.div>
    {/* Samsung S25 Ultra Mockup with Media Slot */}
    <motion.div 
      initial={{ y: 0 }}
      animate={{ y: [0, -18, 0, 18, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      className="relative flex items-center justify-center w-full max-w-[8.94rem] aspect-[9/19] mt-8 md:mt-0"
    >
      {/* Samsung S25 Ultra SVG Frame */}
      <svg viewBox="0 0 180 380" className="absolute inset-0 w-full h-full z-10 pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer Samsung frame: tall, thin bezels, slightly rounded corners */}
        <rect x="6" y="6" width="168" height="368" rx="22" fill="#191A1C" stroke="#bbb" strokeWidth="2"/>
        {/* Inner screen area */}
        <rect x="14" y="16" width="152" height="348" rx="18" fill="#23272F"/>
        {/* Punch-hole camera (centered, top) */}
        <circle cx="90" cy="22" r="4" fill="#444"/>
      </svg>
      {/* Media slot in the Samsung screen */}
      <div className="absolute left-[8%] top-[5%] w-[84%] h-[90%] rounded-xl overflow-hidden z-20 shadow-inner border-4 border-black flex items-center justify-center bg-black">
        {/* Preview image - user screenshot */}
        <img
          src="/images/mobile/Screenshot 2025-07-27 115516.png"
          alt="Samsung S25 Ultra Website Screenshot Preview"
          className="w-full h-full object-cover"
          style={{ borderRadius: '0.75rem' }}
        />
      </div>
    </motion.div>
  </div>

</div>
</section>

    {/* Divider: Preview Your Website → Project Spotlight */}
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
      
      {/* SECTION 5: Our Recent Works */}
<section className="w-full flex flex-col items-center justify-center py-16 md:py-20 text-white" aria-label="Recent Works Section">
  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 text-center">Project Spotlight</h2>
  <div className="w-full max-w-4xl mx-auto text-left mb-6">
    <div className="text-lg font-bold text-white mb-1">Business Name: <span className="font-semibold text-white">Wisteria Events</span></div>
    <div className="text-base text-white mb-1"><span className="font-bold">Industry:</span> <span className="font-medium">Event Services</span></div>
    <div className="text-base text-white mb-1"><span className="font-bold">Services Provided:</span> <span className="font-medium">New Website + Standard SEO</span></div>
    <div className="text-base text-white mb-1"><span className="font-bold">Website Delivered & Live:</span> <span className="font-medium">2 Weeks</span></div>
    <div className="text-base text-white mb-1"><span className="font-bold">URL:</span> <a href="https://wisteria-events.com.au/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-800">wisteria-events.com.au</a></div>
  </div>

  {/* Project Overview */}
  <div className="w-full max-w-4xl mx-auto text-left mb-8">
    <div className="font-bold text-lg mb-1 text-white">Project Overview</div>
    <div className="text-base text-white">
      We partnered with Wisteria Events, a Floral Design Studio based in Sydney, to build a modern, mobile-responsive website that reflects their brand and makes it easy for customers to learn more and get in touch. We also implemented a foundational SEO package to improve their visibility in local search results.
    </div>
  </div>

  {/* Carousel - no container, always 3 images visible */}
  <div className="w-full flex justify-center mb-8">
    <WisteriaCarousel />
  </div>
  </section>

  {/* Project Spotlight CTA Button */}
  {showHeroContent && (
  <motion.div
    className="w-full flex justify-center mb-12"
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.4 }}
  >
    <button
      onClick={() => window.dispatchEvent(new CustomEvent('openInquiryForm'))}
      className="bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white px-10 py-3 rounded-full text-base font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-400"
      style={{boxShadow: '0 4px 18px 0 rgba(49, 132, 253, 0.15)'}}
    >
      <span className="relative z-10">Get a Free Quote</span>
      <span className="absolute inset-0 rounded-full opacity-0 hover:opacity-20  transition-opacity duration-300"></span>
    </button>
  </motion.div>
)}

      <Footer />
      </div>
    </div>
  )
}

