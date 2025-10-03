import { Poppins } from "next/font/google";
import "./globals.css";
import { BaseLayout } from "../components/layouts/BaseLayout";
import { generateSEOMetadata, generateStructuredData } from "../lib/seo";
import Script from 'next/script';

// Configure Poppins font as per user preference
const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

// Generate SEO metadata
export const metadata = generateSEOMetadata({
  title: 'Triada - Διαχείριση Κρατήσεων',
  description: 'Η καλύτερη πλατφόρμα διαχείρισης κρατήσεων για τις ανάγκες σας. Απλή, γρήγορη και αξιόπιστη.',
  keywords: ['κρατήσεις', 'διαχείριση κρατήσεων', 'online booking', 'triada', 'ελλάδα'],
  locale: 'el-GR',
  icon: '/gsslogo_simple.png',
  icons: {
    icon: '/gsslogo_simple.png',
    shortcut: '/gsslogo_simple.png',
    apple: '/gsslogo_simple.png',
  },
});

// Generate structured data
const structuredData = generateStructuredData({
  '@type': 'WebSite',
  name: 'Triada',
  description: 'Διαχείριση Κρατήσεων',
  url: 'https://triada.gr',
});

export default function RootLayout({ children }) {
  return (
    <html lang="el" className={poppins.variable}>
      <head>
        {/* Favicon */}
        <link rel="icon" href="/gsslogo_simple.png" type="image/png" />
        <link rel="shortcut icon" href="/gsslogo_simple.png" type="image/png" />
        <link rel="apple-touch-icon" href="/gsslogo_simple.png" />
        
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
              anonymize_ip: true,
              allow_google_signals: false,
              allow_ad_personalization_signals: false,
            });
          `}
        </Script>
        
        {/* Structured Data */}
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredData }}
        />
      </head>
      <body className={`${poppins.variable} antialiased`} suppressHydrationWarning>
        <BaseLayout>
          {children}
        </BaseLayout>
      </body>
    </html>
  );
}
