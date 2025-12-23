'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';
import { reviews } from '@/lib/data/reviews';
import { prefersReducedMotion } from '@/lib/utils/motion';

gsap.registerPlugin(ScrollTrigger);

export default function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !cardsRef.current) return;

      const cards = cardsRef.current.querySelectorAll('.review-card');

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 50,
          scale: 0.95,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="py-20 md:py-32 bg-cream"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold rounded-full px-4 py-2 mb-4">
            <span className="text-sm font-semibold uppercase tracking-wide">
              Testimonials
            </span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-charcoal via-brand-gold to-gold-warm bg-clip-text text-transparent">
            What Our Clients Say
          </h2>
          <p className="text-lg text-zinc-600">
            Don't just take our word for it. Here's what our satisfied customers have to say.
          </p>
        </div>

        {/* Reviews Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="review-card group relative bg-white border-2 border-border-gray rounded-3xl p-8 transition-all duration-300 hover:border-brand-gold hover:shadow-xl hover:-translate-y-1"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-gold/0 to-brand-gold/0 group-hover:from-brand-gold/5 group-hover:to-brand-gold/10 transition-all duration-300 pointer-events-none" />

              {/* Content */}
              <div className="relative z-10">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-brand-gold text-brand-gold"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-zinc-700 leading-relaxed mb-6 text-base">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Author Info */}
                <div className="border-t border-border-gray pt-4">
                  <p className="font-heading font-bold text-charcoal">
                    {review.name}
                  </p>
                  <p className="text-sm text-brand-gold font-medium">
                    {review.service}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-white border-2 border-border-gray rounded-2xl px-6 py-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-6 h-6 fill-brand-gold text-brand-gold"
                />
              ))}
            </div>
            <div className="h-8 w-px bg-border-gray" />
            <div className="text-left">
              <p className="font-heading font-bold text-charcoal">
                5.0 Average Rating
              </p>
              <p className="text-sm text-zinc-600">
                Based on 3+ reviews
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
