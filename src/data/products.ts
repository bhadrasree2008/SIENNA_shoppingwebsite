import type {CategoryInfo, Product, ProductCategory, SocialLink} from '../types';

export const BRAND_INFO = {
  name: 'SIENNA',
  tagline: 'Understated colour and quiet skin prep for everyday rituals.',
  email: 'hello@siennabeauty.in',
  phoneDisplay: '+91 98765 43210',
  /**
   * Digits only, including country code (no "+" or spaces).
   * Replace with your live WhatsApp Business number before publishing.
   */
  whatsappNumber: '919876543210',
  addressLine1: '14 Indiranagar 12th Main',
  addressLine2: 'Bengaluru, Karnataka 560038',
  hours: 'Tuesday – Sunday, 11:00 AM – 7:30 PM IST',
  socials: [
    {
      label: 'Instagram',
      handle: '@siennabeauty.in',
      href: 'https://instagram.com/',
    },
    {
      label: 'Pinterest',
      handle: 'siennabeauty',
      href: 'https://pinterest.com/',
    },
    {
      label: 'YouTube',
      handle: 'SIENNA Studio',
      href: 'https://youtube.com/',
    },
  ] satisfies SocialLink[],
};

export const CATEGORY_LIST: ProductCategory[] = ['Lips', 'Eyes', 'Face', 'Skin Prep'];

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'Lips',
    label: 'Lips',
    subtitle: 'Velvet mattes, soft satins, and sheer oils',
    image: 'images/lips-studio.jpg',
    imageAlt: 'Deep plum velvet lipstick beside a frosted glass lip gloss wand on pale stone',
  },
  {
    id: 'Eyes',
    label: 'Eyes',
    subtitle: 'Pressed quads, plum mascara, and brow gels',
    image: 'images/eyes-studio.jpg',
    imageAlt: 'Rose-gold four-pan eyeshadow palette next to a matte plum mascara wand',
  },
  {
    id: 'Face',
    label: 'Face',
    subtitle: 'Breathable tints and soft-focus cheek colours',
    image: 'images/face-studio.jpg',
    imageAlt: 'Frosted glass skin tint bottle beside an open petal rose blush compact',
  },
  {
    id: 'Skin Prep',
    label: 'Skin Prep',
    subtitle: 'Silky primers, barrier balms, and fine mists',
    image: 'images/skin-prep-studio.jpg',
    imageAlt: 'Frosted glass primer serum dropper bottle next to an ivory ceramic balm jar',
  },
];

export const HERO_IMAGE = {
  src: 'images/hero-editorial.jpg',
  alt: 'SIENNA rose-gold satin lipstick, frosted serum dropper bottle, and mauve cream blush compact arranged on warm ivory travertine stone',
};

export const ABOUT_IMAGE = {
  src: 'images/about-atelier.jpg',
  alt: 'Minimalist brushed rose-gold cosmetic silhouettes resting on a cream ceramic tray and blush linen cloth',
};

export const PRODUCTS: Product[] = [
  {
    id: 'velvet-matte-lipstick',
    name: 'Velvet Matte Lipstick',
    category: 'Lips',
    shade: 'No. 04 Mulberry Plum',
    shadeHex: '#5D243C',
    finish: 'Soft Velvet Matte',
    size: '3.5 g',
    price: 1250,
    image: 'images/lip-velvet-plum.jpg',
    imageAlt: 'Velvet Matte Lipstick in Mulberry Plum inside a brushed rose-gold tube',
    description:
      'A weightless, powder-soft lipstick bullet that lays down muted plum colour in a single swipe with a comfortable matte finish.',
    bestseller: true,
  },
  {
    id: 'satin-lip-bullet',
    name: 'Cashmere Satin Lipstick',
    category: 'Lips',
    shade: 'No. 02 Muted Rosewood',
    shadeHex: '#9C6268',
    finish: 'Creamy Satin',
    size: '3.5 g',
    price: 1180,
    image: 'images/lip-satin-rosewood.jpg',
    imageAlt: 'Cashmere Satin Lipstick in Muted Rosewood lying flat on ivory travertine stone',
    description:
      'Rich rosewood pigment balanced with a quiet satin sheen that glides smoothly across lips without feeling heavy.',
    bestseller: false,
  },
  {
    id: 'glass-lip-oil',
    name: 'Silk Glaze Lip Oil',
    category: 'Lips',
    shade: 'No. 01 Bare Pearl',
    shadeHex: '#E5D3D0',
    finish: 'High-Shine Sheer',
    size: '6 ml',
    price: 890,
    image: 'images/lip-glass-oil.jpg',
    imageAlt: 'Silk Glaze Lip Oil in a frosted glass tube with rose-gold wand cap',
    description:
      'A cushiony, non-sticky clear lip oil with a refined glass-like lustre designed to wear alone or layered over colour.',
    bestseller: false,
  },
  {
    id: 'atelier-eye-quad',
    name: 'Atelier Eyeshadow Quad',
    category: 'Eyes',
    shade: '01 Dusk & Champagne',
    shadeHex: '#8E626E',
    finish: 'Matte & Satin',
    size: '6.4 g',
    price: 1850,
    image: 'images/eye-velvet-quad.jpg',
    imageAlt: 'Open rose-gold four-pan eyeshadow quad with champagne, taupe, rose, and plum shades',
    description:
      'Four finely milled shades—champagne pearl, warm taupe, dusty rose, and satin plum—housed in a slim rose-gold mirrored compact.',
    bestseller: true,
  },
  {
    id: 'plum-lash-mascara',
    name: 'Sculpted Lash Mascara',
    category: 'Eyes',
    shade: 'Espresso Plum',
    shadeHex: '#3B2331',
    finish: 'Separated Definition',
    size: '8 ml',
    price: 1150,
    image: 'images/eye-plum-mascara.jpg',
    imageAlt: 'Matte deep plum mascara wand resting beside a rose-gold eyeshadow compact',
    description:
      'A tapered fine-bristle mascara in soft espresso-plum that lifts and separates lashes for subtle, clump-free definition.',
    bestseller: false,
  },
  {
    id: 'brow-silk-gel',
    name: 'Feathered Brow Gel',
    category: 'Eyes',
    shade: 'Neutral Taupe',
    shadeHex: '#7A645B',
    finish: 'Flexible Natural Hold',
    size: '5 ml',
    price: 920,
    image: 'images/eye-brow-gel.jpg',
    imageAlt: 'Brushed rose-gold brow gel tube standing on a marble tray next to a cream pot',
    description:
      'A light-tinted sculpting gel that combs arches into place with a soft, brushable finish and zero stiffness.',
    bestseller: false,
  },
  {
    id: 'luminous-skin-tint',
    name: 'Second-Skin Luminous Tint',
    category: 'Face',
    shade: 'Sandstone 03',
    shadeHex: '#C8A07D',
    finish: 'Natural Dewy Veil',
    size: '30 ml',
    price: 1750,
    image: 'images/face-skin-tint.jpg',
    imageAlt: 'Frosted glass bottle of Second-Skin Luminous Tint with brushed rose-gold cap',
    description:
      'A sheer, buildable complexion tint in a frosted glass pump bottle that evens tone while letting natural skin texture show through.',
    bestseller: true,
  },
  {
    id: 'petal-blush-compact',
    name: 'Pressed Petal Blush',
    category: 'Face',
    shade: 'Blush Quartz',
    shadeHex: '#CE929A',
    finish: 'Soft-Focus Satin',
    size: '4.5 g',
    price: 1320,
    image: 'images/face-petal-blush.jpg',
    imageAlt: 'Open round blush compact revealing muted petal rose pressed powder',
    description:
      'Air-milled pressed powder blush in a muted quartz pink that diffuses seamlessly along cheekbones for a quiet flush.',
    bestseller: false,
  },
  {
    id: 'cream-cheek-tint',
    name: 'Velvet Cream Cheek Compact',
    category: 'Face',
    shade: 'Antique Mauve',
    shadeHex: '#A6727A',
    finish: 'Skin-Like Cream',
    size: '5 g',
    price: 1390,
    image: 'images/face-cream-cheek.jpg',
    imageAlt: 'Open rose-gold cream blush compact in antique mauve on ivory stone',
    description:
      'A fingertip-friendly cream cheek tint with a silky balmy texture that blends smoothly over bare skin or base makeup.',
    bestseller: false,
  },
  {
    id: 'hydrating-grip-serum',
    name: 'Dew Veil Primer Serum',
    category: 'Skin Prep',
    shade: 'Universal Translucent',
    shadeHex: '#EFE8E1',
    finish: 'Smooth Luminous Base',
    size: '30 ml',
    price: 1490,
    image: 'images/prep-dew-serum.jpg',
    imageAlt: 'Clear frosted glass primer serum bottle with a metallic rose-gold dropper',
    description:
      'A lightweight, translucent primer serum delivered by rose-gold pipette to create an even, silky canvas beneath colour.',
    bestseller: true,
  },
  {
    id: 'velvet-barrier-balm',
    name: 'Cloud Cream Prep Balm',
    category: 'Skin Prep',
    shade: 'Unscented Ivory',
    shadeHex: '#E8DFD5',
    finish: 'Cushiony Matte-Satin',
    size: '50 ml',
    price: 1580,
    image: 'images/prep-barrier-balm.jpg',
    imageAlt: 'Minimalist ivory ceramic jar of Cloud Cream Prep Balm on warm stone',
    description:
      'A whipped pre-makeup cream housed in an ivory ceramic jar that smooths dry patches and layers effortlessly before tint.',
    bestseller: false,
  },
  {
    id: 'rosewater-prep-mist',
    name: 'Botanical Essence Mist',
    category: 'Skin Prep',
    shade: 'Clear Mist',
    shadeHex: '#D8BEB5',
    finish: 'Fresh Satin Radiance',
    size: '100 ml',
    price: 1120,
    image: 'images/prep-essence-mist.jpg',
    imageAlt: 'Tall brushed rose-gold botanical mist bottle standing on a ceramic tray',
    description:
      'An ultra-fine refreshing mist formulated to prep skin before makeup and soften the look of pressed powders after application.',
    bestseller: false,
  },
];

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}

/**
 * Resolves paths inside `public/` cleanly with Vite's configured `base`
 * (`/SIENNA_shoppingwebsite/`), ensuring images load on GitHub Pages.
 */
export function getAssetUrl(relativePath: string): string {
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

export function buildWhatsAppOrderUrl(product: Product): string {
  const cleanNumber = BRAND_INFO.whatsappNumber.replace(/\D/g, '');
  const message = `Hello SIENNA, I would like to order ${product.name} (${product.shade}) — ${formatINR(product.price)}. Please let me know availability and delivery details.`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
