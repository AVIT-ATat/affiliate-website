export const defaultMetadata = {
  metadataBase: new URL('https://avanceit.com.au'),
  title: {
    default: 'Avance IT | Enterprise Technology Solutions',
    template: '%s | Avance IT'
  },
  description: 'Empowering businesses with innovative technology solutions, custom web development, and digital transformation services. Based in Sydney, Australia.',
  keywords: ['IT Solutions', 'Web Development', 'Digital Transformation', 'Technology Consulting', 'Custom Software', 'Sydney', 'Australia'],
  authors: [{ name: 'Avance IT' }],
  creator: 'Avance IT',
  publisher: 'Avance IT',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: 'https://avanceit.com.au',
    siteName: 'Avance IT',
    title: 'Avance IT | Enterprise Technology Solutions',
    description: 'Empowering businesses with innovative technology solutions and digital transformation strategies.'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  }
}

export const generateMetadata = ({ title, description }) => {
  return {
    ...defaultMetadata,
    title: title || defaultMetadata.title,
    description: description || defaultMetadata.description,
    openGraph: {
      ...defaultMetadata.openGraph,
      title: title || defaultMetadata.openGraph.title,
      description: description || defaultMetadata.openGraph.description,
    },
  }
}
