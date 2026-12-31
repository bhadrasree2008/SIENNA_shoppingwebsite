import {ArrowDownUp, Search, X} from 'lucide-react';
import {useMemo} from 'react';
import {CATEGORY_LIST} from '../data/products';
import {useReveal} from '../hooks/useReveal';
import type {CategoryFilter, Product, SortOption} from '../types';
import {ProductCard} from './ProductCard';

interface ProductCatalogProps {
  products: Product[];
  selectedCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  onQuickView: (product: Product) => void;
}

const FILTER_OPTIONS: CategoryFilter[] = ['All', ...CATEGORY_LIST];

export function ProductCatalog({
  products,
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onQuickView,
}: ProductCatalogProps) {
  const {ref, isVisible} = useReveal<HTMLElement>();

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      if (!matchesCategory) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shade.toLowerCase().includes(query) ||
        product.finish.toLowerCase().includes(query)
      );
    });

    const sorted = [...matched];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const hasActiveFilters = selectedCategory !== 'All' || searchQuery.trim() !== '' || sortBy !== 'featured';

  const handleReset = () => {
    onCategoryChange('All');
    onSearchChange('');
    onSortChange('featured');
  };

  return (
    <section
      id="shop"
      ref={ref}
      aria-labelledby="shop-heading"
      className={`bg-ivory py-20 sm:py-24 lg:py-28 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="shop-heading"
              className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.01em] text-plum"
            >
              The Collection
            </h2>
            <p className="mt-3 max-w-lg text-base text-plum-soft">
              Select any piece to inspect shade details, finish notes, and order directly on
              WhatsApp.
            </p>
          </div>
          <p className="text-sm tabular-nums text-plum-muted shrink-0">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        {/* Search, category filter, and price sorting toolbar */}
        <div className="mt-10 flex flex-col gap-5 border-y border-line py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Interactive Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onCategoryChange(category)}
                    className={`min-h-10 rounded-sm px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-plum text-ivory'
                        : 'bg-blush/70 text-plum-soft hover:bg-blush hover:text-plum'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-plum-muted"
                  aria-hidden="true"
                />
                <label htmlFor="product-search" className="sr-only">
                  Search products by name, shade, or category
                </label>
                <input
                  id="product-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => onSearchChange(event.target.value)}
                  placeholder="Search name or shade"
                  className="h-11 w-full rounded-sm border border-line bg-white pl-10 pr-9 text-sm text-plum placeholder:text-plum-muted/80 transition-colors focus:border-rose-gold-dark focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-sm text-plum-muted hover:text-plum"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="relative sm:w-48 shrink-0">
                <ArrowDownUp
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-plum-muted"
                  aria-hidden="true"
                />
                <label htmlFor="product-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="product-sort"
                  value={sortBy}
                  onChange={(event) => onSortChange(event.target.value as SortOption)}
                  className="h-11 w-full appearance-none rounded-sm border border-line bg-white pl-10 pr-8 text-sm text-plum transition-colors focus:border-rose-gold-dark focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-plum-muted"
                >
                  ▾
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-sm bg-blush/60 px-6 py-16 text-center">
            <h3 className="font-serif text-2xl font-normal text-plum">
              No matching products
            </h3>
            <p className="mx-auto mt-3 max-w-sm text-sm text-plum-soft">
              Try a different shade or product name, or reset your active filters to view all 12
              essentials.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-sm bg-plum px-6 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-rose-gold-dark"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
