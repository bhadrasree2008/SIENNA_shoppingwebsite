import {useReveal} from '../hooks/useReveal';
import type {Product} from '../types';
import {ProductCard} from './ProductCard';

interface BestsellersProps {
  products: Product[];
  onQuickView: (product: Product) => void;
}

export function Bestsellers({products, onQuickView}: BestsellersProps) {
  const {ref, isVisible} = useReveal<HTMLElement>();
  const bestsellers = products.filter((product) => product.bestseller).slice(0, 4);

  return (
    <section
      id="bestsellers"
      ref={ref}
      aria-labelledby="bestsellers-heading"
      className={`bg-blush py-20 sm:py-24 lg:py-28 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="bestsellers-heading"
              className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-plum"
            >
              Signature Bestsellers
            </h2>
            <p className="mt-3 max-w-md text-base text-plum-soft">
              Four cornerstone staples across lips, eyes, complexion, and prep.
            </p>
          </div>

          <a
            href="#shop"
            className="inline-flex min-h-10 items-center text-sm font-medium text-plum underline decoration-rose-gold underline-offset-8 transition-colors hover:text-rose-gold-dark whitespace-nowrap shrink-0"
          >
            View all 12 products
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {bestsellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
