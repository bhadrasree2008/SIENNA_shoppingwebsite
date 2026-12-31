import {MessageCircle, X} from 'lucide-react';
import {useEffect, useRef} from 'react';
import {BRAND_INFO, buildWhatsAppOrderUrl, formatINR} from '../data/products';
import type {Product} from '../types';
import {ProductImage} from './ProductImage';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({product, onClose}: QuickViewModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!product) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const whatsappUrl = buildWhatsAppOrderUrl(product);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="animate-modal-backdrop fixed inset-0 bg-plum/55 backdrop-blur-[2px]"
      />

      {/* Modal Panel */}
      <div className="animate-modal-panel relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-y-auto rounded-sm bg-ivory shadow-modal md:grid md:grid-cols-2 md:overflow-hidden">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-ivory/90 text-plum shadow-sm transition-colors hover:bg-blush hover:text-plum"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Product Photo */}
        <div className="aspect-[4/3] w-full bg-blush/50 md:aspect-auto md:h-full">
          <ProductImage
            src={product.image}
            alt={product.imageAlt}
            eager
            className="h-full w-full object-cover"
            fallbackLabel={product.name}
          />
        </div>

        {/* Product Details & WhatsApp Order CTA */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-plum-muted">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.size}</span>
            </div>

            <h2
              id="quick-view-title"
              className="mt-2 font-serif text-2xl sm:text-3xl font-normal leading-tight text-plum"
            >
              {product.name}
            </h2>

            <p className="mt-3 text-xl font-medium tabular-nums text-plum">
              {formatINR(product.price)}
            </p>

            <div className="mt-5 flex items-center gap-2.5 border-y border-line py-3.5 text-sm text-plum">
              <span
                aria-hidden="true"
                className="h-4 w-4 shrink-0 rounded-full border border-plum/20"
                style={{backgroundColor: product.shadeHex}}
              />
              <span>
                <span className="text-plum-muted">Shade: </span>
                <span className="font-medium">{product.shade}</span>
              </span>
            </div>

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-plum-muted">Finish</dt>
                <dd className="text-plum">{product.finish}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-plum-muted">Net content</dt>
                <dd className="tabular-nums text-plum">{product.size}</dd>
              </div>
            </dl>

            <p className="mt-5 text-sm leading-relaxed text-plum-soft">
              {product.description}
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-sm bg-plum px-6 py-3 text-sm font-medium text-ivory transition-colors duration-150 hover:bg-rose-gold-dark"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
            <p className="text-center text-xs text-plum-muted">
              Opens WhatsApp ({BRAND_INFO.phoneDisplay}) with a pre-filled message for this item.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
