import React from 'react';

/**
 * SEO Configuration and Utilities
 * Single Responsibility: Handles SEO optimization and metadata
 * Security: Sanitizes content for SEO
 */

/**
 * Default SEO configuration
 */
export const defaultSEO = {
  title: 'Triada - Διαχείριση Κρατήσεων',
  description: 'Η καλύτερη πλατφόρμα διαχείρισης κρατήσεων για τις ανάγκες σας. Απλή, γρήγορη και αξιόπιστη.',
  icon: '/gsslogo_simple.png',
  keywords: [
    'κρατήσεις',
    'διαχείριση κρατήσεων',
    'online booking',
    'triada',
    'ελλάδα',
    'αθήνα'
  ],
  openGraph: {
    type: 'website',
    locale: 'el_GR',
    url: 'https://triada.gr',
    siteName: 'Triada',
    images: [
      {
        url: 'https://triada.gr/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Triada - Διαχείριση Κρατήσεων',
      },
    ],
  },
  twitter: {
    handle: '@triada_gr',
    site: '@triada_gr',
    cardType: 'summary_large_image',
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
  },
  alternates: {
    canonical: 'https://triada.gr',
    languages: {
      'el-GR': 'https://triada.gr',
      'en-US': 'https://triada.gr/en',
    },
  },
};

/**
 * Generate page-specific SEO metadata
 * @param {object} options - SEO options
 * @returns {object} Generated metadata
 */
export const generateSEOMetadata = (options = {}) => {
  const {
    title,
    description,
    keywords = [],
    image,
    url,
    noIndex = false,
    canonical,
    locale = 'el-GR',
    icon,
  } = options;

  // Sanitize inputs
  const sanitizedTitle = title ? sanitizeForSEO(title) : defaultSEO.title;
  const sanitizedDescription = description ? sanitizeForSEO(description) : defaultSEO.description;
  const sanitizedKeywords = [...defaultSEO.keywords, ...keywords].filter(Boolean);

  const metadata = {
    title: sanitizedTitle,
    description: sanitizedDescription,
    keywords: sanitizedKeywords.join(', '),
    icon: icon || '/gsslogo_simple.png',
    openGraph: {
      ...defaultSEO.openGraph,
      title: sanitizedTitle,
      description: sanitizedDescription,
      url: url || defaultSEO.openGraph.url,
      locale,
      images: image ? [image] : defaultSEO.openGraph.images,
    },
    twitter: {
      ...defaultSEO.twitter,
      title: sanitizedTitle,
      description: sanitizedDescription,
      images: image ? [image] : defaultSEO.openGraph.images,
    },
    robots: noIndex ? {
      index: false,
      follow: false,
    } : defaultSEO.robots,
    alternates: {
      canonical: canonical || defaultSEO.alternates.canonical,
      languages: defaultSEO.alternates.languages,
    },
  };

  return metadata;
};

/**
 * Sanitize content for SEO
 * @param {string} content - Content to sanitize
 * @returns {string} Sanitized content
 */
export const sanitizeForSEO = (content) => {
  if (!content) return '';
  
  return content
    .replace(/[<>]/g, '') // Remove HTML tags
    .replace(/&[a-zA-Z]+;/g, '') // Remove HTML entities
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim()
    .substring(0, 160); // Limit length for descriptions
};

/**
 * Generate structured data (JSON-LD)
 * @param {object} data - Structured data
 * @returns {string} JSON-LD string
 */
export const generateStructuredData = (data) => {
  const baseData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Triada',
    description: defaultSEO.description,
    url: 'https://triada.gr',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://triada.gr/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const structuredData = { ...baseData, ...data };
  
  return JSON.stringify(structuredData, null, 2);
};

/**
 * Generate breadcrumb structured data
 * @param {Array} breadcrumbs - Breadcrumb items
 * @returns {string} JSON-LD string
 */
export const generateBreadcrumbStructuredData = (breadcrumbs) => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return JSON.stringify(structuredData, null, 2);
};

/**
 * SEO component for Next.js
 * @param {object} props - SEO props
 * @returns {JSX.Element} SEO head component
 */
export const SEOHead = ({ 
  title, 
  description, 
  keywords, 
  image, 
  url, 
  noIndex, 
  canonical,
  locale = 'el-GR',
  structuredData 
}) => {
  const metadata = generateSEOMetadata({
    title,
    description,
    keywords,
    image,
    url,
    noIndex,
    canonical,
    locale,
  });

  return (
    <>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords} />
      <meta name="robots" content={metadata.robots.index ? 'index,follow' : 'noindex,nofollow'} />
      
      {/* Open Graph */}
      <meta property="og:type" content={metadata.openGraph.type} />
      <meta property="og:title" content={metadata.openGraph.title} />
      <meta property="og:description" content={metadata.openGraph.description} />
      <meta property="og:url" content={metadata.openGraph.url} />
      <meta property="og:site_name" content={metadata.openGraph.siteName} />
      <meta property="og:locale" content={metadata.openGraph.locale} />
      {metadata.openGraph.images.map((img, index) => (
        <React.Fragment key={index}>
          <meta property="og:image" content={img.url} />
          <meta property="og:image:width" content={img.width} />
          <meta property="og:image:height" content={img.height} />
          <meta property="og:image:alt" content={img.alt} />
        </React.Fragment>
      ))}
      
      {/* Twitter */}
      <meta name="twitter:card" content={metadata.twitter.cardType} />
      <meta name="twitter:site" content={metadata.twitter.site} />
      <meta name="twitter:creator" content={metadata.twitter.handle} />
      <meta name="twitter:title" content={metadata.twitter.title} />
      <meta name="twitter:description" content={metadata.twitter.description} />
      
      {/* Canonical */}
      <link rel="canonical" href={metadata.alternates.canonical} />
      
      {/* Language alternatives */}
      {Object.entries(metadata.alternates.languages).map(([lang, url]) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}
      
      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
      )}
    </>
  );
};

/**
 * Page-specific SEO configurations
 */
export const pageSEO = {
  home: {
    title: 'Triada - Διαχείριση Κρατήσεων',
    description: 'Η καλύτερη πλατφόρμα διαχείρισης κρατήσεων. Απλή, γρήγορη και αξιόπιστη για όλες τις ανάγκες σας.',
    keywords: ['κρατήσεις', 'διαχείριση κρατήσεων', 'online booking', 'triada'],
  },
  bookings: {
    title: 'Κρατήσεις - Triada',
    description: 'Διαχειριστείτε τις κρατήσεις σας εύκολα και γρήγορα. Προβολή, επεξεργασία και διαχείριση κρατήσεων.',
    keywords: ['κρατήσεις', 'διαχείριση', 'προγραμματισμός'],
  },
  services: {
    title: 'Υπηρεσίες - Triada',
    description: 'Ανακαλύψτε τις υπηρεσίες μας. Πλήρης λύση διαχείρισης κρατήσεων για επιχειρήσεις.',
    keywords: ['υπηρεσίες', 'διαχείριση κρατήσεων', 'επιχειρήσεις'],
  },
  contact: {
    title: 'Επικοινωνία - Triada',
    description: 'Επικοινωνήστε μαζί μας για οποιαδήποτε ερώτηση ή υποστήριξη. Είμαστε εδώ για να σας βοηθήσουμε.',
    keywords: ['επικοινωνία', 'υποστήριξη', 'βοήθεια', 'triada'],
  },
};
