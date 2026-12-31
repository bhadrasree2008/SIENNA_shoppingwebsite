import {ArrowRight} from 'lucide-react';
import {HERO_IMAGE} from '../data/products';
import {ProductImage} from './ProductImage';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-ivory-soft"
    >
      {/* Desktop full-bleed background photography with soft ivory scrim */}
      <div className="hidden md:block absolute inset-0">
        <ProductImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          eager
          className="h-full w-full object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/90 to-ivory/15"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:min-h-[600px] lg:min-h-[660px] md:justify-center py-12 sm:py-16 md:py-24">
          <div className="max-w-xl">
            <h1
              id="hero-heading"
              className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.12] tracking-[-0.015em] text-plum"
            >
              Quiet colour, thoughtfully crafted for daily wear.
            </h1>

            <p className="mt-6 max-w-md text-base sm:text-[1.0625rem] leading-relaxed text-plum-soft">
              Minimalist lip, eye, face, and skin prep essentials in soft plum, rosewood, and
              luminous neutral tones.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="#shop"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-plum px-8 py-3 text-sm font-medium text-ivory shadow-soft transition-all duration-200 hover:bg-rose-gold-dark hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#bestsellers"
                className="inline-flex min-h-12 items-center py-2 text-sm font-medium text-plum underline decoration-rose-gold underline-offset-8 transition-colors duration-150 hover:text-rose-gold-dark hover:decoration-rose-gold-dark whitespace-nowrap shrink-0"
              >
                View Bestsellers
              </a>
            </div>
          </div>

          {/* Mobile editorial image displayed cleanly below copy */}
          <div className="mt-10 md:hidden overflow-hidden rounded-sm shadow-soft">
            <ProductImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              eager
              className="aspect-[16/10] w-full object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
