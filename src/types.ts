export type ProductCategory = 'Lips' | 'Eyes' | 'Face' | 'Skin Prep';

export type CategoryFilter = 'All' | ProductCategory;

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  shade: string;
  shadeHex: string;
  finish: string;
  size: string;
  price: number;
  image: string;
  imageAlt: string;
  description: string;
  bestseller: boolean;
}

export interface CategoryInfo {
  id: ProductCategory;
  label: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}
