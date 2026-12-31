import {Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {BRAND_INFO} from '../data/products';

const FOOTER_LINKS = [
  {label: 'Categories', href: '#categories'},
  {label: 'Shop Collection', href: '#shop'},
  {label: 'Bestsellers', href: '#bestsellers'},
  {label: 'About SIENNA', href: '#about'},
];

export function Footer() {
  const generalWhatsAppUrl = `https://wa.me/${BRAND_INFO.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    'Hello SIENNA, I have a question about your makeup collection.',
  )}`;

  return (
    <footer id="contact" className="bg-plum text-ivory">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-serif text-2xl font-medium tracking-[0.24em] text-ivory"
            >
              {BRAND_INFO.name}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/80">
              {BRAND_INFO.tagline}
            </p>
            <div className="mt-6">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 rounded-sm bg-rose-gold px-5 py-2.5 text-sm font-medium text-plum transition-colors duration-150 hover:bg-ivory"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h2 className="font-serif text-lg font-medium text-ivory">Contact</h2>
            <ul className="mt-4 space-y-3.5 text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-gold" aria-hidden="true" />
                <span>
                  {BRAND_INFO.addressLine1}
                  <br />
                  {BRAND_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-rose-gold" aria-hidden="true" />
                <a
                  href={`tel:${BRAND_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-ivory"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-rose-gold" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="transition-colors hover:text-ivory"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-ivory/65">{BRAND_INFO.hours}</p>
          </div>

          {/* Links & Socials */}
          <div className="grid grid-cols-2 gap-8 md:col-span-3 md:grid-cols-1 md:gap-8">
            <div>
              <h2 className="font-serif text-lg font-medium text-ivory">Explore</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="transition-colors hover:text-ivory">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-lg font-medium text-ivory">Follow</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
                {BRAND_INFO.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-ivory"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/15 pt-8 text-xs text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p>Sample catalogue prices shown in Indian Rupees (&#8377;).</p>
        </div>
      </div>
    </footer>
  );
}
