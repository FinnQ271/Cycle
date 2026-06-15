export type Product = {
  id: number
  slug: string
  name: string
  brand: string
  category: string
  price: number
  oldPrice?: number
  badge?: string
  rating: number
  reviews: number
  soldMessage: string
  description: string
  images: string[]
  colors: Array<{
    name: string
    value: string
  }>
  sku: string
  available: string
}

export const products: Product[] = [
  {
    id: 1,
    slug: "heybike-galaxy-t",
    name: "Heybike Galaxy T",
    brand: "Max Hero",
    category: "Cycle",
    price: 160,
    rating: 4.75,
    reviews: 1,
    soldMessage: "41 sold in last 16 hours",
    description:
      "A compact e-bike built for comfortable city rides, daily commuting, and weekend cruising with a lightweight frame and stable handling.",
    images: [
      "/assets/img/cycle/product-details/img-1.jpg",
      "/assets/img/cycle/product-details/img-2.jpg",
      "/assets/img/cycle/product-details/img-3.jpg",
      "/assets/img/cycle/product-details/img-4.jpg",
      "/assets/img/cycle/product/product-2/product-3.jpg"
    ],
    colors: [
      { name: "Chestnut", value: "#8D694A" },
      { name: "Iridium", value: "#3A3F32" },
      { name: "Darb", value: "#7B7C4C" }
    ],
    sku: "FS0006GL",
    available: "In stock"
  },
  {
    id: 2,
    slug: "urtopia-joy-carbon-e-bike",
    name: "Urtopia Joy Carbon E-Bike",
    brand: "Promax",
    category: "Cycle",
    price: 2999,
    rating: 4.8,
    reviews: 8,
    soldMessage: "24 sold in last 16 hours",
    description:
      "A smooth carbon e-bike for riders who want responsive acceleration, clean styling, and dependable range.",
    images: [
      "/assets/img/cycle/product/product-1/product-1.jpg",
      "/assets/img/cycle/product/product-1/product-4.jpg",
      "/assets/img/cycle/product/product-1/product-3.jpg",
      "/assets/img/cycle/product/product-1/product-2.jpg"
    ],
    colors: [
      { name: "Spinel", value: "#8A1737" },
      { name: "Wheat", value: "#EDECE7" },
      { name: "Sky Blue", value: "#8EA9B9" },
      { name: "Gray", value: "#6A6A6A" }
    ],
    sku: "URJOY001",
    available: "In stock"
  },
  {
    id: 3,
    slug: "heybike-ec-compact-city",
    name: "Heybike EC Compact City",
    brand: "Promax",
    category: "Cycle",
    price: 3000,
    rating: 4.7,
    reviews: 5,
    soldMessage: "18 sold in last 16 hours",
    description:
      "A compact city bike with a practical frame, nimble control, and clean electric assistance for urban routes.",
    images: [
      "/assets/img/cycle/product/product-3/product-3.jpg",
      "/assets/img/cycle/product/product-3/product-1.jpg",
      "/assets/img/cycle/product/product-3/product-2.jpg"
    ],
    colors: [
      { name: "White", value: "#ECE8E3" },
      { name: "Metal Grey", value: "#6F7077" },
      { name: "Yellow", value: "#F3E450" }
    ],
    sku: "HBEC003",
    available: "In stock"
  },
  {
    id: 4,
    slug: "carbon-fold-1-e-bike",
    name: "Carbon Fold 1 E-Bike",
    brand: "Promax",
    category: "Cycle",
    price: 4444,
    badge: "New",
    rating: 4.9,
    reviews: 10,
    soldMessage: "32 sold in last 16 hours",
    description:
      "A premium folding e-bike designed for small storage spaces, daily travel, and strong electric performance.",
    images: [
      "/assets/img/cycle/product/product-4/product-3.jpg",
      "/assets/img/cycle/product/product-4/product-1.jpg",
      "/assets/img/cycle/product/product-4/product-2.jpg"
    ],
    colors: [
      { name: "Avocado", value: "#C5D1A6" },
      { name: "Rangitoto", value: "#2C3C1D" },
      { name: "River Blue", value: "#365D8E" }
    ],
    sku: "CFOLD004",
    available: "In stock"
  }
]
