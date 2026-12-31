import {ABOUT_IMAGE} from '../data/products';
import {useReveal} from '../hooks/useReveal';
import {ProductImage} from './ProductImage';

export function About() {
  const {ref, isVisible} = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className={`bg-ivory py-20 sm:py-24 lg:py-28 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-sm bg-ivory-soft shadow-soft">
            <ProductImage
              src={ABOUT_IMAGE.src}
              alt={ABOUT_IMAGE.alt}
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
              fallbackLabel="SIENNA"
            />
          </div>

          <div className="flex flex-col justify-center">
            <h2
              id="about-heading"
              className="font-serif text-3xl sm:text-4xl font-normal leading-tight tracking-[-0.01em] text-plum"
            >
              Made for the unhurried minutes before you step out.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-plum-soft">
              SIENNA began with a simple editorial edit: twelve considered staples across lips,
              eyes, face, and skin prep, curated to work harmoniously together without overflowing
              a vanity tray.
            </p>

            <p className="mt-4 text-base leading-relaxed text-plum-soft">
              Every shade sits comfortably between warm neutral and deep plum—designed for soft
              definition, buildable colour, and brushed rose-gold cases meant to feel calm in the
              hand.
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-plum-muted">Edit Size</dt>
                <dd className="mt-1 font-serif text-2xl tabular-nums text-plum">12</dd>
              </div>
              <div>
                <dt className="text-xs text-plum-muted">Core Categories</dt>
                <dd className="mt-1 font-serif text-2xl tabular-nums text-plum">4</dd>
              </div>
              <div>
                <dt className="text-xs text-plum-muted">Direct Ordering</dt>
                <dd className="mt-1 font-serif text-2xl text-plum">WhatsApp</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
