'use client';
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from '@vercel/analytics/react';
import "./globals.css";
import '../styles/scrollbar-hide.css';
import { defaultMetadata } from './metadata.config';

// Optimize font loading
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: 'swap', // Prevent font FOIT
  preload: true,
  adjustFontFallback: true,
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});


// Enable streaming and progressive rendering


import { useState, useEffect } from 'react';
import InquiryForm from '@/components/InquiryForm';

export default function RootLayout({ children }) {
  const [showInquiryForm, setShowInquiryForm] = useState(false);

  useEffect(() => {
    const handler = () => setShowInquiryForm(true);
    window.addEventListener('openInquiryForm', handler);
    return () => window.removeEventListener('openInquiryForm', handler);
  }, []);

  useEffect(() => {
    if (showInquiryForm) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showInquiryForm]);
  return (
    <html 
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Preload critical assets */}
        <link
          rel="preconnect"
          href="https://avanceit.com.au"
          crossOrigin="anonymous"
        />
        <link 
          rel="dns-prefetch" 
          href="https://avanceit.com.au" 
        />
        
        {/* Performance optimizations */}
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="color-scheme" content="dark light" />
        
        {/* SEO: Canonical URL */}
        <link rel="canonical" href="https://avanceit.com.au" />
        
        {/* SEO: Title & Description */}
        <title>Avance IT | High-Performance Web Design & Development in Australia</title>
        <meta name="description" content="Avance IT delivers professional, high-quality websites in days, not weeks. Boost your business with fast, modern, SEO-optimized web development and design services in Australia." />
        
        {/* SEO: Open Graph Tags */}
        <meta property="og:title" content="Avance IT | High-Performance Web Design & Development in Australia" />
        <meta property="og:description" content="Avance IT delivers professional, high-quality websites in days, not weeks. Boost your business with fast, modern, SEO-optimized web development and design services in Australia." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://avanceit.com.au" />
        <meta property="og:image" content="https://avanceit.com.au/og-image.png" />
        <meta property="og:site_name" content="Avance IT" />
        
        {/* SEO: Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Avance IT | High-Performance Web Design & Development in Australia" />
        <meta name="twitter:description" content="Avance IT delivers professional, high-quality websites in days, not weeks. Boost your business with fast, modern, SEO-optimized web development and design services in Australia." />
        <meta name="twitter:image" content="https://avanceit.com.au/og-image.png" />
        
        {/* SEO: Enhanced Structured Data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          'name': 'Avance IT',
          'url': 'https://avanceit.com.au',
          'logo': 'https://avanceit.com.au/logo.png',
          'sameAs': [
            'https://www.linkedin.com/company/avance-it-pty-ltd/',
            'https://www.facebook.com/avanceitptyltd',
            'https://www.instagram.com/avanceitptyltd/'
          ],
          'contactPoint': [{
            '@type': 'ContactPoint',
            'email': 'engage-us@avanceit.com.au',
            'contactType': 'customer service',
            'areaServed': 'AU',
            'availableLanguage': ['English']
          }]
        }) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          'url': 'https://avanceit.com.au',
          'name': 'Avance IT',
          'potentialAction': {
            '@type': 'SearchAction',
            'target': 'https://avanceit.com.au/?q={search_term_string}',
            'query-input': 'required name=search_term_string'
          }
        }) }} />
        
        {/* Security headers */}
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="SAMEORIGIN" />
        <meta httpEquiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=()" />
      </head>
      <body className="antialiased min-h-screen">
        {children}
        <InquiryForm isVisible={showInquiryForm} onClose={() => setShowInquiryForm(false)} />
        <Analytics />
      </body>
    </html>
  );
}
