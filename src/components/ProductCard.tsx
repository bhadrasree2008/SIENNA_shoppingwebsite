import {formatINR} from '../data/products';
import type {Product} from '../types';
import {ProductImage} from './ProductImage';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({product, onQuickView}: ProductCardProps) {
  return (
    <article className="h-full">
      <button
        type="button"
        onClick={() => onQuickView(product)}
        aria-label={`Quick view ${product.name}, ${product.shade}, ${formatINR(product.price)}`}
        className="group flex h-full w-full flex-col overflow-hidden rounded-sm bg-white text-left shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hover"
      >
        <div className="aspect-[4/3] w-full overflow-hidden bg-ivory-soft">
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            fallbackLabel={product.name}
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2 text-xs text-plum-muted">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.finish}</span>
          </div>

          <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-plum transition-colors duration-150 group-hover:text-rose-gold-dark">
            {product.name}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-sm text-plum-soft">
            <span
              aria-hidden="true"
              className="h-3 w-3 shrink-0 rounded-full border border-plum/15"
              style={{backgroundColor: product.shadeHex}}
            />
            <span className="truncate">{product.shade}</span>
          </div>

          <div className="mt-auto pt-5">
            <div className="flex items-center justify-between gap-3 border-t border-line/60 pt-4">
              <span className="text-sm font-medium tabular-nums text-plum">
                {formatINR(product.price)}
              </span>
              <span className="text-xs font-medium text-rose-gold-dark transition-colors duration-150 group-hover:text-plum whitespace-nowrap shrink-0">
                Quick view
              </span>
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}
