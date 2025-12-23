import Image from 'next/image';
import { Phone, Mail, Clock } from 'lucide-react';
import { businessInfo } from '@/lib/data/business';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Image
                src="/logo/hugos-logo.png"
                alt={businessInfo.name}
                width={360}
                height={120}
                className="h-24 w-auto"
              />
            </div>
            <p className="text-white/80 mb-4">
              {businessInfo.tagline}. {businessInfo.subheadline}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-green/20 border border-accent-green/30">
              <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-accent-green uppercase tracking-wide">
                {businessInfo.badge}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#services"
                  className="text-white/80 hover:text-brand-gold transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="text-white/80 hover:text-brand-gold transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  className="text-white/80 hover:text-brand-gold transition-colors"
                >
                  Process
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="text-white/80 hover:text-brand-gold transition-colors"
                >
                  Reviews
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-white/80 hover:text-brand-gold transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-bold mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={businessInfo.phoneHref}
                  className="flex items-center gap-3 text-white/80 hover:text-brand-gold transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-gold/20 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-white/60">Call us</p>
                    <p className="font-semibold">{businessInfo.phoneDisplay}</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={businessInfo.smsHref}
                  className="flex items-center gap-3 text-white/80 hover:text-brand-gold transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-gold/20 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-white/60">Text us</p>
                    <p className="font-semibold">Fast quotes</p>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-center gap-3 text-white/80">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-white/60">Hours</p>
                    <p className="font-semibold">{businessInfo.hours}</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            &copy; {currentYear} {businessInfo.name}. All rights reserved.
          </p>
          <div className="text-center md:text-right">
            <p className="text-white/60 text-sm">
              Serving {businessInfo.area} with professional care
            </p>
            <p className="text-white/40 text-xs mt-1">
              made by <a href="https://antoshkadev.com/" rel="nofollow" className="hover:text-white/60 transition-colors">Antoshkadev</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
