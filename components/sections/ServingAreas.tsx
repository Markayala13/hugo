'use client';

import { MapPin } from 'lucide-react';

const cities = [
  'Phoenix',
  'Scottsdale',
  'Tempe',
  'Mesa',
  'Chandler',
  'Gilbert',
  'Glendale',
  'Peoria',
  'Surprise',
  'Avondale',
  'Goodyear',
  'Buckeye',
  'Queen Creek',
  'Apache Junction',
  'Fountain Hills',
  'Paradise Valley',
  'Cave Creek',
  'Carefree',
];

export default function ServingAreas() {
  return (
    <section className="py-16 md:py-20 bg-cream border-t border-border-gray">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold rounded-full px-4 py-2 mb-4">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-semibold uppercase tracking-wide">
              Service Area
            </span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-black mb-3 bg-gradient-to-r from-charcoal to-brand-gold bg-clip-text text-transparent">
            Serving Phoenix Metro Area
          </h2>
          <p className="text-zinc-600 max-w-2xl mx-auto">
            Professional painting services throughout Phoenix and all surrounding cities
          </p>
        </div>

        {/* Cities Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <div
                key={city}
                className="bg-white border-2 border-border-gray rounded-full px-5 py-2.5 text-charcoal font-medium hover:bg-brand-gold/10 hover:border-brand-gold hover:text-brand-gold transition-all duration-200"
              >
                {city}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
