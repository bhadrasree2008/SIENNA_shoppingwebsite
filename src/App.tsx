import {useState} from 'react';
import {About} from './components/About';
import {Bestsellers} from './components/Bestsellers';
import {Categories} from './components/Categories';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ProductCatalog} from './components/ProductCatalog';
import {QuickViewModal} from './components/QuickViewModal';
import {PRODUCTS} from './data/products';
import type {CategoryFilter, Product, ProductCategory, SortOption} from './types';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const handleSelectCategoryFromShowcase = (category: ProductCategory) => {
    setSelectedCategory(category);
    const shopSection = document.getElementById('shop');
    if (shopSection) {
      shopSection.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen bg-ivory text-plum">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-plum focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ivory"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Categories onSelectCategory={handleSelectCategoryFromShowcase} />
        <ProductCatalog
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onQuickView={setActiveProduct}
        />
        <Bestsellers products={PRODUCTS} onQuickView={setActiveProduct} />
        <About />
      </main>

      <Footer />

      <QuickViewModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}
