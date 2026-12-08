import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/config";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Atlas Club Meerut | Premium Wedding & Banquet Venue",
    template: "%s | Atlas Club Meerut",
  },
  description:
    "Atlas Club is Meerut's premier wedding and events destination. An extraordinary setting with grand indoor banquet hall and outdoor wedding lawn for weddings, receptions, and celebrations. Located on Bijli Bamba Bypass, Meerut, UP.",
  keywords: [
    "Atlas Club Meerut",
    "banquet hall in Meerut",
    "wedding venue in Meerut",
    "wedding lawn in Meerut",
    "marriage hall in Meerut",
    "wedding reception venue Meerut",
    "event venue Meerut",
    "birthday party venue Meerut",
    "corporate event venue Meerut",
    "best banquet hall Meerut",
    "outdoor wedding lawn Meerut",
  ],
  authors: [{ name: "Atlas Club" }],
  creator: "Atlas Club",
  publisher: "Atlas Club",
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Atlas Club Meerut | Premium Wedding & Banquet Venue",
    description:
      "An extraordinary destination for weddings, receptions, and unforgettable celebrations in Meerut, Uttar Pradesh.",
    images: [
      {
        url: "/images/hero/atlas-hero.png",
        width: 1400,
        height: 933,
        alt: "Atlas Club Meerut — illuminated wedding venue at night with decorated banquet tables",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas Club Meerut | Premium Wedding & Banquet Venue",
    description:
      "An extraordinary destination for weddings, receptions, and unforgettable celebrations in Meerut.",
    images: ["/images/hero/atlas-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  name: "Atlas Club",
  description:
    "Premium wedding and events destination in Meerut, Uttar Pradesh, India. Featuring a grand indoor banquet hall and outdoor wedding lawn.",
  url: siteConfig.url,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bijli Bamba Bypass",
    addressLocality: "Meerut",
    addressRegion: "Uttar Pradesh",
    postalCode: "250002",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.coordinates.lat,
    longitude: siteConfig.coordinates.lng,
  },
  image: `${siteConfig.url}/images/hero/atlas-hero.png`,
  priceRange: "₹₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Card",
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.lat,
      longitude: siteConfig.coordinates.lng,
    },
    geoRadius: "50000",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
