import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSlider from '@/components/sections/HeroSlider';
import Stats from '@/components/sections/Stats';
import Services from '@/components/sections/Services';
import ProjectsCarousel from '@/components/sections/ProjectsCarousel';
import Process from '@/components/sections/Process';
import Reviews from '@/components/sections/Reviews';
import Contact from '@/components/sections/Contact';
import ServingAreas from '@/components/sections/ServingAreas';
import { businessInfo } from '@/lib/data/business';

export default function Home() {
  // JSON-LD Structured Data for Local Business - Hugo's Painting Service
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://hugospainting.com/#business',
    additionalType: 'PaintingContractor',
    name: businessInfo.name,
    url: 'https://hugospainting.com',
    telephone: businessInfo.phone,
    priceRange: '$$',
    email: businessInfo.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Phoenix',
      addressRegion: 'AZ',
      addressCountry: 'US'
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Phoenix',
        '@id': 'https://en.wikipedia.org/wiki/Phoenix,_Arizona'
      },
      {
        '@type': 'City',
        name: 'Scottsdale',
      },
      {
        '@type': 'City',
        name: 'Tempe',
      },
      {
        '@type': 'City',
        name: 'Mesa',
      },
      {
        '@type': 'City',
        name: 'Chandler',
      },
      {
        '@type': 'City',
        name: 'Gilbert',
      },
      {
        '@type': 'City',
        name: 'Glendale',
      }
    ],
    description: `${businessInfo.tagline}. ${businessInfo.subheadline}`,
    slogan: businessInfo.tagline,
    foundingDate: businessInfo.established,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Painting Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            serviceType: 'Interior Painting',
            name: 'Interior Painting Service',
            description: 'Transform your indoor spaces with flawless finishes and attention to detail.',
            provider: {
              '@type': 'LocalBusiness',
              name: businessInfo.name
            },
            areaServed: 'Phoenix Metropolitan Area'
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            serviceType: 'Exterior Painting',
            name: 'Exterior Painting Service',
            description: 'Protect and beautify your home\'s exterior with weather-resistant coatings.',
            provider: {
              '@type': 'LocalBusiness',
              name: businessInfo.name
            },
            areaServed: 'Phoenix Metropolitan Area'
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            serviceType: 'Stucco Repair',
            name: 'Stucco Repair Service',
            description: 'Restore and seal stucco surfaces before painting for lasting durability.',
            provider: {
              '@type': 'LocalBusiness',
              name: businessInfo.name
            },
            areaServed: 'Phoenix Metropolitan Area'
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            serviceType: 'Drywall Repair',
            name: 'Drywall Repair Service',
            description: 'Fix cracks, holes, and imperfections for a perfect paint surface.',
            provider: {
              '@type': 'LocalBusiness',
              name: businessInfo.name
            },
            areaServed: 'Phoenix Metropolitan Area'
          },
        },
      ],
    },
    knowsAbout: [
      'Interior Painting',
      'Exterior Painting',
      'Residential Painting',
      'Commercial Painting',
      'Stucco Repair',
      'Drywall Repair',
      'Power Washing',
      'Cabinet Painting'
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '50',
      bestRating: '5',
      worstRating: '1'
    },
    paymentAccepted: 'Cash, Credit Card, Debit Card, Venmo, Zelle',
    currenciesAccepted: 'USD'
  };

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Skip to main content for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-gold focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main id="main-content">
        <HeroSlider />
        <Stats />
        <Services />
        <ProjectsCarousel />
        <Process />
        <Reviews />
        <Contact />
        <ServingAreas />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
