'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processSteps } from '@/lib/data/process';
import { prefersReducedMotion } from '@/lib/utils/motion';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !stepsRef.current) return;

      const steps = stepsRef.current.querySelectorAll('.process-step');

      gsap.fromTo(
        steps,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 75%',
            end: 'bottom 25%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold rounded-full px-4 py-2 mb-4">
            <span className="text-sm font-semibold uppercase tracking-wide">
              Our Process
            </span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-charcoal via-brand-gold to-gold-warm bg-clip-text text-transparent">
            How We Work
          </h2>
          <p className="text-lg text-zinc-600">
            Simple, transparent, and professional from start to finish.
          </p>
        </div>

        {/* Process Steps */}
        <div ref={stepsRef} className="max-w-5xl mx-auto">
          {processSteps.map((step, index) => (
            <div
              key={step.id}
              className="process-step relative"
            >
              {/* Connection Line (not on last item) */}
              {index < processSteps.length - 1 && (
                <div className="absolute left-8 md:left-12 top-24 bottom-0 w-0.5 bg-border-gray" />
              )}

              {/* Step Card */}
              <div className="relative flex flex-col md:flex-row gap-6 md:gap-8 mb-12 md:mb-16">
                {/* Number Circle */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-4 border-brand-gold bg-white flex items-center justify-center">
                    <span className="text-2xl md:text-4xl font-heading font-black text-brand-gold">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-2 md:pt-4">
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-charcoal mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-zinc-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-zinc-600 mb-6 text-lg">
            Ready to get started? Contact us today for your free estimate.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-brand-gold text-white px-8 py-4 rounded-2xl font-semibold hover:bg-gold-warm transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
          >
            Get Free Estimate
          </a>
        </div>
      </div>
    </section>
  );
}
