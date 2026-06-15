import { useEffect, useState } from "react"
import { getProducts } from "../api/products"
import type { Product } from "../types/product"

function formatPrice(price: number) {
  return `$${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
}

function ProductList() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    let isMounted = true

    getProducts().then((items) => {
      if (isMounted) {
        setProducts(items)
      }
    })

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <main className="product-list-page">
      <section className="product-list-header">
        <div className="container container-1750">
          <div>
            <span className="aq-section-subtitle ff-satoshi-reg mb-10">Cycle Collection</span>
            <h1 className="aq-section-title ff-onest-bold fs-38 mb-0">Shop Products</h1>
          </div>
        </div>
      </section>

      <section className="product-list-grid-section">
        <div className="container container-1750">
          <div className="product-list-grid">
            {products.map((product) => (
              <article className="product-list-card" key={product.id}>
                <a className="product-list-card-media" href={`/shop/${product.slug}`}>
                  {product.badge ? <span className="product-list-badge">{product.badge}</span> : null}
                  <img src={product.images[0]} alt={product.name} />
                </a>
                <div className="product-list-card-content">
                  <span>{product.brand}</span>
                  <h2>
                    <a href={`/shop/${product.slug}`}>{product.name}</a>
                  </h2>
                  <strong>{formatPrice(product.price)}</strong>
                  <div className="product-list-swatches">
                    {product.colors.map((color) => (
                      <i key={color.value} style={{ backgroundColor: color.value }} title={color.name} />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default ProductList
