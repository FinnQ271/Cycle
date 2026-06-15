import type { Product } from "../data/products"

export type ProductRow = {
  id: number
  slug: string
  name: string
  brand: string
  category: string
  price: number
  old_price: number | null
  badge: string | null
  rating: number
  reviews: number
  sold_message: string
  description: string
  images: string[]
  colors: Array<{ name: string; value: string }>
  sku: string
  available: string
  created_at?: string
  updated_at?: string
}

export function productRowToProduct(row: ProductRow): Product {
  return {
    id: Number(row.id),
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    category: row.category,
    price: Number(row.price),
    oldPrice: row.old_price === null ? undefined : Number(row.old_price),
    badge: row.badge ?? undefined,
    rating: Number(row.rating),
    reviews: Number(row.reviews),
    soldMessage: row.sold_message,
    description: row.description,
    images: Array.isArray(row.images) ? row.images : [],
    colors: Array.isArray(row.colors) ? row.colors : [],
    sku: row.sku,
    available: row.available,
  }
}
