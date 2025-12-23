import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
// Font configurations - Ultra Modern with gradients
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

// SEO Metadata - Hugo's Painting Service
export const metadata: Metadata = {
  metadataBase: new URL('https://hugospainting.com'),
  title: {
    default: "Hugo's Painting Service | Premium Interior & Exterior Painting Phoenix",
    template: "%s | Hugo's Painting Service"
  },
  description:
    "Professional painting services in Phoenix Metro. Clean finishes, on-time service, free estimates. Interior & exterior painting, stucco repair, drywall repair. Call (602) 299-0276 today!",
  keywords: [
    "painting Phoenix",
    "interior painting Phoenix",
    "exterior painting Phoenix",
    "professional painter Phoenix",
    "residential painting",
    "commercial painting",
    "house painter Phoenix",
    "stucco repair Phoenix",
    "drywall repair Phoenix",
    "power washing Phoenix",
    "Hugo's Painting",
    "Phoenix painter",
    "Arizona painting service",
    "licensed painter",
    "painting contractor Phoenix",
    "home painting Phoenix",
    "cabinet painting",
    "painting service near me"
  ],
  authors: [{ name: "Hugo's Painting Service" }],
  creator: "Hugo's Painting Service",
  publisher: "Hugo's Painting Service",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hugospainting.com",
    siteName: "Hugo's Painting Service",
    title: "Hugo's Painting Service | Premium Painting Phoenix",
    description:
      "Professional painting services in Phoenix Metro. Clean finishes, on-time service, free estimates. Call (602) 299-0276!",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Hugo's Painting Service - Professional Painting Phoenix",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hugo's Painting Service | Premium Painting Phoenix",
    description:
      "Professional painting services in Phoenix Metro. Clean finishes, on-time service, free estimates!",
    images: ["/images/twitter-image.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://hugospainting.com",
  },
  category: "Painting & Home Improvement",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />

        {/* Search Engine Verification */}
        <meta name="msvalidate.01" content="your-bing-verification-code" />

        {/* Theme Color */}
        <meta name="theme-color" content="#A87414" />
        <meta name="msapplication-TileColor" content="#A87414" />

        {/* Apple Touch Icons */}
        <link rel="apple-touch-icon" sizes="180x180" href="/images/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/images/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/images/icon-192x192.png" />

        {/* Additional SEO Meta Tags */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Hugo's Painting Service" />

        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />

        {/* DNS Prefetch */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      </head>
      <body
        className={`${montserrat.variable} ${inter.variable} font-body antialiased bg-cream text-charcoal`}
      >
        {children}
      </body>
    </html>
  );
}
