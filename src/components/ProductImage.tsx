import {useState} from 'react';
import {getAssetUrl} from '../data/products';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackLabel?: string;
}

export function ProductImage({
  src,
  alt,
  className = '',
  eager = false,
  fallbackLabel = 'SIENNA',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-blush via-ivory-soft to-blush-deep text-plum-soft ${className}`}
      >
        <span className="font-serif text-xl tracking-[0.22em] text-plum/80">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={getAssetUrl(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
