import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

/**
 * Root layout component for the SU-CASA Therapy landing page
 * Includes SEO metadata and font configuration
 */
const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SU-CASA Therapy | Early Intervention for Families (Ages 0-3)",
  description: "Warm, evidence-based therapy services for families with children ages 0-3. Supporting speech, motor, and developmental milestones in a no-pressure environment. Free consultation available.",
  keywords: [
    "early intervention therapy",
    "speech therapy toddlers",
    "occupational therapy children",
    "developmental delays",
    "family therapy",
    "play-based therapy",
    "SU-CASA therapy"
  ],
  authors: [{ name: "SU-CASA Therapy" }],
  creator: "SU-CASA Therapy",
  publisher: "SU-CASA Therapy",
  robots: "index, follow",
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#f59e0b", // amber-500
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sucasatherapy.co",
    siteName: "SU-CASA Therapy",
    title: "SU-CASA Therapy | Early Intervention for Families (Ages 0-3)",
    description: "Warm, evidence-based therapy services for families with children ages 0-3. Supporting speech, motor, and developmental milestones in a no-pressure environment.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SU-CASA Therapy - Supporting Early Development"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    site: "@sucasatherapy",
    creator: "@sucasatherapy",
    title: "SU-CASA Therapy | Early Intervention for Families (Ages 0-3)",
    description: "Warm, evidence-based therapy services for families with children ages 0-3. Free consultation available.",
    images: ["/og-image.jpg"]
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Additional meta tags for better SEO and accessibility */}
        <meta name="application-name" content="SU-CASA Therapy" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="SU-CASA Therapy" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Structured data for local business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HealthAndBeautyBusiness",
              "name": "SU-CASA Therapy",
              "description": "Early intervention therapy services for families with children ages 0-3",
              "url": "https://sucasatherapy.co",
              "telephone": "+1-123-456-7890",
              "email": "hello@sucasatherapy.co",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Family Street, Suite 100",
                "addressLocality": "Hometown",
                "addressRegion": "ST",
                "postalCode": "12345",
                "addressCountry": "US"
              },
              "openingHours": [
                "Mo-Fr 08:00-18:00",
                "Sa 09:00-15:00"
              ],
              "priceRange": "$$",
              "acceptsReservations": true,
              "servesCuisine": [],
              "paymentAccepted": "Cash, Credit Card, Insurance",
              "currenciesAccepted": "USD"
            })
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-amber-500 text-amber-900 px-4 py-2 rounded-2xl font-medium z-50"
        >
          Skip to main content
        </a>

        <div className="min-h-screen flex flex-col">
          {children}
        </div>

        {/* Analytics and other scripts would go here */}
      </body>
    </html>
  )
}