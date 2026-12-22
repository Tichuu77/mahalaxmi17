import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import "@/styles/components.css"

const BASE_URL = "https://pb.mahalaxmiinfra.in"

export const metadata: Metadata = {
  title: "Mahalaxmi Nagar 51 Anaya Nagpur | NMRDA & MahaRERA Approved Villa Plots | Mahalaxmi Infra",
  description: "Explore Mahalaxmi Nagar 51 (Anaya) by Mahalaxmi Infra — a 78-acre master-planned residential plotted township at Mouza Sumthana, touching Samruddhi Mahamarg & MIHAN Nagpur. MahaRERA: PP1190002602003. Contact Liladhar Dhoke (+91 8600711157).",
  generator: "v0.app",
  icons: "/Mahalaxmi Infra new Logo.png",
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: BASE_URL
  },
  openGraph: {
    title: "Mahalaxmi Nagar 51 Anaya | 78-Acre Villa Plotted Township Nagpur",
    description: "Premium NMRDA sanctioned & MahaRERA approved (PP1190002602003) villa plots at Mouza Sumthana, Samruddhi Corridor, Nagpur. Contact Liladhar Dhoke (+91 8600711157).",
    url: BASE_URL,
    siteName: "Mahalaxmi Nagar 51 Anaya",
    type: "website",
    images: [
      {
        url: "/m51-entrance-gate.jpeg",
        width: 1200,
        height: 630,
        alt: "Mahalaxmi Nagar 51 Anaya Grand Entrance Gate"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahalaxmi Nagar 51 Anaya | Villa Plots Nagpur",
    description: "78-Acre master-planned residential plotted township at Mouza Sumthana, Nagpur. MahaRERA: PP1190002602003.",
    images: ["/m51-entrance-gate.jpeg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1
    }
  },
  keywords: [
    "Mahalaxmi Nagar 51",
    "Mahalaxmi Nagar 51 Anaya",
    "Mahalaxmi Nagar 51 Nagpur",
    "Mahalaxmi Nagar 51 Sumthana",
    "Anaya Mahalaxmi Nagar 51",
    "Anaya plots Nagpur",
    "Mahalaxmi Infra",
    "Mahalaxmi Infra Nagpur",
    "Mahalaxmi Infra projects",
    "plots in Mouza Sumthana Nagpur",
    "Samruddhi Mahamarg plots Nagpur",
    "plots near MIHAN Nagpur",
    "plots near AIIMS Nagpur",
    "PP1190002602003",
    "A50500037527",
    "NMRDA approved plots in Nagpur",
    "villa plots in Nagpur",
    "residential plots Nagpur",
    "plots for sale in MIHAN Nagpur",
    "Wardha Road Nagpur property"
  ]
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TCG77MQD');` }} />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-P4GKJJ3V" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        
        {/* Local Business Schema */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          "name": "Mahalaxmi Infra",
          "url": BASE_URL,
          "logo": `${BASE_URL}/Malaxmi-Final-Logo.-2png.png`,
          "description": "Premium residential plotted development with NMRDA & MahaRERA approval in Nagpur",
          "areaServed": "Nagpur, Maharashtra, India",
          "telephone": "+91-8600711157",
          "email": "liladhar.mahalaxmiinfra@gmail.com",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Flat 103–104, Laxmivihar Apartment, Beside Hotel Airport Centre Point, Wardha Road, Somalwada",
            "addressLocality": "Nagpur",
            "addressRegion": "Maharashtra",
            "postalCode": "440025",
            "addressCountry": "IN"
          }
        }) }} />

        {/* Organization Schema */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Mahalaxmi Infra",
          "alternateName": "Mahalaxmi Infrastructure",
          "url": BASE_URL,
          "logo": `${BASE_URL}/Malaxmi-Final-Logo.-2png.png`,
          "description": "Premium NMRDA & MahaRERA approved residential plotted developments in Nagpur",
          "telephone": "+91-8600711157",
          "email": "liladhar.mahalaxmiinfra@gmail.com",
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "Customer Service",
            "telephone": "+91-8600711157",
            "email": "liladhar.mahalaxmiinfra@gmail.com",
            "contactOption": "TollFree"
          },
          "founder": "Liladhar Dhoke",
          "foundingDate": "2012"
        }) }} />

        {/* Website Schema */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "Mahalaxmi Infra",
          "url": BASE_URL,
          "potentialAction": {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": `${BASE_URL}/search?q={search_term_string}`
            },
            "query-input": "required name=search_term_string"
          }
        }) }} />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TCG77MQD"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
 
        {children}
        <Analytics />
      </body>
    </html>
  )
}
