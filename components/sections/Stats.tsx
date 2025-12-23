'use client';

import { Award, CheckCircle, Users } from 'lucide-react';

const stats = [
  {
    id: 1,
    icon: Award,
    number: '15+',
    label: 'Years Experience',
    description: 'Professional painting services',
  },
  {
    id: 2,
    icon: CheckCircle,
    number: '500+',
    label: 'Homes Painted',
    description: 'Satisfied homeowners',
  },
  {
    id: 3,
    icon: Users,
    number: '100%',
    label: 'Satisfaction',
    description: 'Quality guaranteed',
  },
];

export default function Stats() {
  return (
    <section className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="group relative bg-white border-2 border-border-gray rounded-3xl p-8 transition-all duration-300 hover:border-brand-gold hover:shadow-2xl hover:-translate-y-2"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-gold/0 to-brand-gold/0 group-hover:from-brand-gold/5 group-hover:to-brand-gold/10 transition-all duration-300 pointer-events-none" />

                {/* Content */}
                <div className="relative z-10 text-center">
                  {/* Icon */}
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-brand-gold/10 text-brand-gold flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-white transition-all duration-300">
                    <Icon className="w-10 h-10" />
                  </div>

                  {/* Number */}
                  <h3 className="font-heading text-5xl md:text-6xl font-black bg-gradient-to-r from-charcoal to-brand-gold bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </h3>

                  {/* Label */}
                  <p className="font-heading text-xl font-bold text-charcoal mb-2">
                    {stat.label}
                  </p>

                  {/* Description */}
                  <p className="text-zinc-600 text-sm">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
