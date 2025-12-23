'use client';

import { Phone, MessageSquare } from 'lucide-react';
import Button from '@/components/ui/Button';
import { businessInfo } from '@/lib/data/business';

export default function HeroSlider() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-charcoal">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero2.mp4" type="video/mp4" />
        </video>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between pt-40 md:pt-48 pb-12">
        {/* Top Content - Badge, Title, Subtitle */}
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Free Estimates Badge */}
            <div className="mb-4 md:mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-green/10 border-2 border-accent-green/30">
              <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
              <span className="text-sm md:text-base font-bold text-accent-green uppercase tracking-wide">
                {businessInfo.badge}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black mb-3 md:mb-4 bg-gradient-to-r from-white via-brand-gold to-gold-warm bg-clip-text text-transparent leading-tight">
              {businessInfo.tagline}
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-2xl text-cream font-medium max-w-2xl mx-auto">
              {businessInfo.subheadline}
            </p>
          </div>
        </div>

        {/* Bottom Content - Buttons and Trust */}
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <Button
                variant="primary"
                size="lg"
                href={businessInfo.phoneHref}
                className="gap-2 text-lg px-8 py-4 shadow-2xl hover:scale-105 transition-transform w-full sm:w-auto"
              >
                <Phone className="w-5 h-5" />
                Call / Text {businessInfo.phoneDisplay}
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="#contact"
                className="gap-2 text-lg px-8 py-4 shadow-xl hover:scale-105 transition-transform w-full sm:w-auto"
              >
                <MessageSquare className="w-5 h-5" />
                Get Free Estimate
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-white/80 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-brand-gold rounded-full" />
                <span className="font-semibold">Serving {businessInfo.area}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-white/60 hover:text-brand-gold transition-colors group"
        aria-label="Scroll to services"
      >
        <span className="text-sm font-medium">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1 group-hover:border-brand-gold transition-colors">
          <div className="w-1.5 h-3 bg-brand-gold rounded-full animate-bounce" />
        </div>
      </a>
    </section>
  );
}
