import {ArrowUpRight} from 'lucide-react';
import {CATEGORIES} from '../data/products';
import {useReveal} from '../hooks/useReveal';
import type {ProductCategory} from '../types';
import {ProductImage} from './ProductImage';

interface CategoriesProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export function Categories({onSelectCategory}: CategoriesProps) {
  const {ref, isVisible} = useReveal<HTMLElement>();

  return (
    <section
      id="categories"
      ref={ref}
      aria-labelledby="categories-heading"
      className={`bg-blush py-20 sm:py-24 lg:py-28 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="categories-heading"
              className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-plum"
            >
              Shop by Category
            </h2>
            <p className="mt-3 max-w-md text-base text-plum-soft">
              Four focused edits designed to layer effortlessly from first prep to final swipe.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              className="group flex flex-col overflow-hidden rounded-sm bg-ivory text-left shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-ivory-soft">
                <ProductImage
                  src={category.image}
                  alt={category.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackLabel={category.label}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium text-plum">
                      {category.label}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 text-rose-gold-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-plum-soft">
                    {category.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
