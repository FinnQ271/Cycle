import { fallbackProducts } from "../data/fallbackProducts"
import type { Product } from "../types/product"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:3000"

async function requestJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`)

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }

  return response.json() as Promise<T>
}

export async function getProducts(): Promise<Product[]> {
  try {
    const data = await requestJson<{ products: Product[] }>("/api/products")
    return data.products
  } catch {
    return fallbackProducts
  }
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  try {
    const data = await requestJson<{ product: Product }>(`/api/product/${slug}`)
    return data.product
  } catch {
    return fallbackProducts.find((product) => product.slug === slug)
  }
}
