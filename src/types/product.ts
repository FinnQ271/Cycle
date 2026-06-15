export type Product = {
  id: number;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  rating: number;
  reviews: number;
  soldMessage: string;
  description: string;
  images: string[];
  colors: Array<{
    name: string;
    value: string;
  }>;
  sku: string;
  available: string;
};
