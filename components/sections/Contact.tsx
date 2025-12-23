'use client';

import { Phone, MessageSquare, CheckCircle2, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { businessInfo } from '@/lib/data/business';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold rounded-full px-4 py-2 mb-4">
            <span className="text-sm font-semibold uppercase tracking-wide">
              Get In Touch
            </span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-charcoal via-brand-gold to-gold-warm bg-clip-text text-transparent">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg text-zinc-600">
            Get your free estimate today. We're here to help with any painting project.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
            {/* Call/Text Card */}
            <a
              href={businessInfo.phoneHref}
              className={cn(
                'group relative bg-gradient-to-br from-brand-gold to-gold-warm rounded-3xl p-8 md:p-10',
                'shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer block'
              )}
            >
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
                  Call / Text Now
                </h3>

                {/* Phone Number */}
                <p className="text-white/90 text-lg md:text-2xl font-bold mb-4">
                  {businessInfo.phoneDisplay}
                </p>

                {/* Description */}
                <p className="text-white/80 text-sm">
                  Speak directly with Hugo. Perfect for urgent projects or
                  detailed questions.
                </p>

                {/* Arrow */}
                <div className="mt-6 flex items-center gap-2 text-white font-medium group-hover:gap-3 transition-all">
                  Tap to call or text
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </a>

            {/* Service Area */}
            <div className="bg-white border-2 border-border-gray rounded-3xl p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-charcoal mb-2">
                    Service Area
                  </h4>
                  <p className="text-zinc-600">
                    Serving {businessInfo.area}
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Signals */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-brand-gold" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal">Free Estimates</p>
                  <p className="text-sm text-zinc-600">No obligation quotes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
