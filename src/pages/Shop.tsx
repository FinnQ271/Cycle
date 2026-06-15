import { useEffect, useState } from "react"
import { getProduct } from "../api/products"
import { fallbackProducts } from "../data/fallbackProducts"
import type { Product } from "../types/product"

type ShopProps = {
  slug?: string
}

function formatPrice(price: number) {
  return `$${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}`
}

function Shop({ slug = "heybike-galaxy-t" }: ShopProps) {
    const [selectedImage, setSelectedImage] = useState(0)
    const [product, setProduct] = useState<Product>(() => fallbackProducts.find((item) => item.slug === slug) ?? fallbackProducts[0])

    useEffect(() => {
      let isMounted = true

      setSelectedImage(0)
      getProduct(slug).then((item) => {
        if (isMounted && item) {
          setProduct(item)
        }
      })

      return () => {
        isMounted = false
      }
    }, [slug])

    return (
        <>
<main className="shop-page">
  {/* breadcrumb area start */}
  <div className="pd-breadcrumb-area">
    <div className="container">
      <div className="row">
        <div className="col-xl-8">
          <div className="pd-breadcrumb-content">
            <div className="pd-breadcrumb-list">
              <span><a href="#">home</a></span>
              <span>/</span>
              <span><a href="#">shop</a></span>
              <span>/</span>
              <span><a href="#">{product.name}</a></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* breadcrumb area end */}
  {/* product details area start */}
  <div className="aq-product-details-thumbnails-style cycle-product-details-style pb-120">
    <div className="container">
      <div className="row">
        <div className="col-lg-6 order-lg-1 order-2">
          <div className="product-details-slider-wrap aq-sticky-on">
            <div className="product-slider-main-wrap p-relative mb-10">
              <div className="product-slider-main slider-for p-relative">
                {product.images.map((image, index) => (
                  <div className={`product-slider-for-img${selectedImage === index ? " active" : ""}`} key={`${image}-${index}`}>
                    <a className="popup-image" href={image}>
                      <img src={image} alt={product.name} />
                    </a>
                  </div>
                ))}
              </div>
              <div className="product-slider-arrow" />
            </div>
            <div className="product-slider-nav-2 slider-nav-2">
              {product.images.map((image, index) => (
                <button
                  className={`product-slider-nav-img${selectedImage === index ? " active" : ""}`}
                  key={`${image}-thumb-${index}`}
                  onClick={() => setSelectedImage(index)}
                  type="button"
                  aria-label={`View product image ${index + 1}`}
                >
                  <img src={image} alt={`${product.name} thumbnail`} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="col-lg-6 order-lg-2 order-1">
          <div className="aq-product-details-wrap aq-sticky-on pt-25 ml-30">
            {/* product info  */}
            <div className="aq-product-details-category"><span>{product.brand}</span></div>
            <h3 className="aq-product-details-title mb-10">{product.name}</h3>
            {/* inventory details  */}
            <div className="tp-product-details-inventory">
              <div className="aq-product-details-rating-wrapper d-flex align-items-center">
                <div className="aq-product-details-rating-box d-flex align-items-center mb-15">
                  <div className="aq-product-details-rating">
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={14} height={13} viewBox="0 0 14 13" fill="none">
                        <path d="M6.6574 0L8.50892 4.4516L13.3148 4.83688L9.65322 7.9734L10.7719 12.6631L6.6574 10.15L2.5429 12.6631L3.66157 7.9734L0 4.83688L4.80587 4.4516L6.6574 0Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={14} height={13} viewBox="0 0 14 13" fill="none">
                        <path d="M6.6574 0L8.50892 4.4516L13.3148 4.83688L9.65322 7.9734L10.7719 12.6631L6.6574 10.15L2.5429 12.6631L3.66157 7.9734L0 4.83688L4.80587 4.4516L6.6574 0Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={14} height={13} viewBox="0 0 14 13" fill="none">
                        <path d="M6.6574 0L8.50892 4.4516L13.3148 4.83688L9.65322 7.9734L10.7719 12.6631L6.6574 10.15L2.5429 12.6631L3.66157 7.9734L0 4.83688L4.80587 4.4516L6.6574 0Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={14} height={13} viewBox="0 0 14 13" fill="none">
                        <path d="M6.6574 0L8.50892 4.4516L13.3148 4.83688L9.65322 7.9734L10.7719 12.6631L6.6574 10.15L2.5429 12.6631L3.66157 7.9734L0 4.83688L4.80587 4.4516L6.6574 0Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={14} height={13} viewBox="0 0 14 13" fill="none">
                        <path d="M6.6574 0L8.50892 4.4516L13.3148 4.83688L9.65322 7.9734L10.7719 12.6631L6.6574 10.15L2.5429 12.6631L3.66157 7.9734L0 4.83688L4.80587 4.4516L6.6574 0Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span className="avarage">{product.rating}</span>
                  </div>
                  <div className="aq-product-details-reviews">
                    <span>( {product.reviews} review{product.reviews === 1 ? "" : "s"} )</span>
                  </div>
                </div>
                <div className="aq-product-details-fomo-mesg mb-15">
                  <span><i>🔥</i> {product.soldMessage}</span>
                </div>
              </div>
            </div>
            {/* price info  */}
            <div className="aq-product-details-price-wrap mb-20">
              <ins><span className="aq-product-details-price new-price">{formatPrice(product.price)}</span></ins>
            </div>
            <div className="aq-product-details-mesg-wrap mb-25">
              <p className="slide-text">
                {product.description}
              </p>
              <button className="toggle-btn">Read More..</button>
            </div>
            <div className="product-details-people-view d-inline-flex align-items-center mb-30">
              <span className="product-details-people-viewicon">
                <svg xmlns="http://www.w3.org/2000/svg" width={15} height={12} viewBox="0 0 15 12" fill="none">
                  <path d="M0.599609 5.59961C0.599609 5.59961 3.09961 0.599609 7.47461 0.599609C11.8496 0.599609 14.3496 5.59961 14.3496 5.59961C14.3496 5.59961 11.8496 10.5996 7.47461 10.5996C3.09961 10.5996 0.599609 5.59961 0.599609 5.59961Z" stroke="#141414" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7.47461 7.47461C8.51014 7.47461 9.34961 6.63514 9.34961 5.59961C9.34961 4.56408 8.51014 3.72461 7.47461 3.72461C6.43908 3.72461 5.59961 4.56408 5.59961 5.59961C5.59961 6.63514 6.43908 7.47461 7.47461 7.47461Z" stroke="#141414" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p><span id="viewerCount" /> people are viewing this right now</p>
            </div>
            {/* product-variation */}
            <div className="aq-product-color aq-product-color-large mb-25">
              <h4 className="aq-product-details-title-sm mb-15"><label>Color:</label> {product.colors[0]?.name}</h4>
              <ul>
                {product.colors.map((color, index) => (
                  <li className={`aq-product-color-item aq-tooltip-top aq-color-swatch${index === 0 ? " active" : ""}`} key={color.value}>
                    <span className="aq-tooltip-item">{color.name}</span>
                    <span className="aq-product-color-value" style={{ backgroundColor: color.value }} />
                  </li>
                ))}
              </ul>
            </div>
            {/* product-action */}
            <div className="aq-product-details-action-wrapper mb-25">
              <div className="aq-product-details-action-item-wrapper d-sm-flex align-items-center">
                <div className="aq-product-details-quantity">
                  <div className="aq-product-quantity mb-10 mr-10">
                    <span className="aq-cart-minus">
                      <svg width={11} height={2} viewBox="0 0 11 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <input className="aq-cart-input" type="text" defaultValue={1} />
                    <span className="aq-cart-plus">
                      <svg width={11} height={12} viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 6H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M5.5 10.5V1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>
                <div className="aq-product-details-add-to-cart d-flex align-items-center mb-10 w-100">
                  <div className="aq-product-details-add-to-cart-btn w-100">
                    <button className="aq-btn-black btn-square w-100">Add To Cart</button>
                  </div>
                  <button type="button" className="aq-product-action-btn action-btn-2 aq-wishlist-btn aq-tooltip-top">
                    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={16} viewBox="0 0 18 16" fill="none">
                      <path d="M14.7197 1.52347C12.5744 0.244089 10.7019 0.759666 9.57712 1.58092C9.11591 1.91766 8.88531 2.08602 8.74963 2.08602C8.61396 2.08602 8.38336 1.91766 7.92215 1.58092C6.79733 0.759666 4.9249 0.244089 2.77958 1.52347C-0.0359114 3.20253 -0.67299 8.7418 5.82126 13.4151C7.05821 14.3052 7.67668 14.7502 8.74963 14.7502C9.82258 14.7502 10.4411 14.3052 11.678 13.4151C18.1723 8.7418 17.5352 3.20253 14.7197 1.52347Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>                                                                               
                    <span className="aq-tooltip-item">Wishlist</span>
                  </button>
                  <button type="button" className="aq-product-action-btn action-btn-2 aq-compare-btn aq-tooltip-top">
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={14} viewBox="0 0 16 14" fill="none">
                      <path d="M11.6755 5.91828L14.2612 3.33412M14.2612 3.33412L11.6755 0.75M14.2612 3.33412L1.74999 3.33374M3.33562 8.07153L0.75 10.6557L3.33562 13.2398M13.7724 10.75H1.26122" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>                                                                          
                    <span className="aq-tooltip-item">Compare</span>
                  </button>
                </div>
              </div>
              <div className="aq-product-details-buy-now-btn">
                <button className="aq-btn-black btn-red-bg btn-square w-100">Buy Now</button>
              </div>
            </div>
            {/* product-action */}
            <div className="aq-product-details-action-sm">
              <button type="button" className="aq-product-details-action-sm-btn" data-bs-target="#exampleModalToggle5" data-bs-toggle="modal">
                <svg xmlns="http://www.w3.org/2000/svg" width={19} height={16} viewBox="0 0 19 16" fill="none">
                  <path d="M18.1509 6.77558H18.8009C18.8009 6.668 18.7742 6.5621 18.7232 6.46738L18.1509 6.77558ZM9.77434 0.778871L9.9752 0.160685V0.160684L9.77434 0.778871ZM11.4597 2.46428L10.8416 2.66514V2.66514L11.4597 2.46428ZM11.6739 5.56632L11.0557 5.76718V5.76718L11.6739 5.56632ZM12.7975 6.68992L12.5966 7.30811V7.30811L12.7975 6.68992ZM3.24311 13.5259C3.60165 13.5437 3.90679 13.2676 3.92466 12.909C3.94254 12.5505 3.66637 12.2453 3.30783 12.2275L3.27547 12.8767L3.24311 13.5259ZM1.29111 12.26L0.831495 12.7197H0.831495L1.29111 12.26ZM6.77553 12.2508C6.41654 12.2508 6.12555 12.5418 6.12558 12.9008C6.12561 13.2598 6.41664 13.5508 6.77563 13.5508L6.77558 12.9008L6.77553 12.2508ZM15.4935 12.2275C15.1349 12.2453 14.8588 12.5505 14.8767 12.909C14.8945 13.2676 15.1997 13.5437 15.5582 13.5259L15.5258 12.8767L15.4935 12.2275ZM0.650391 0.000390649C0.291406 0.000390649 0.000390649 0.291406 0.000390649 0.650391C0.000390649 1.00938 0.291406 1.30039 0.650391 1.30039V0.650391V0.000390649ZM1.32369 10.2433C1.30582 9.88478 1.00068 9.60862 0.642138 9.62649C0.283598 9.64436 0.00743204 9.9495 0.0253041 10.308L0.674498 10.2757L1.32369 10.2433ZM0.650569 3.5004C0.291584 3.5004 0.000568688 3.79142 0.000568688 4.1504C0.000568688 4.50939 0.291584 4.8004 0.650569 4.8004V4.1504V3.5004ZM5.90073 4.8004C6.25971 4.8004 6.55073 4.50939 6.55073 4.1504C6.55073 3.79142 6.25971 3.5004 5.90073 3.5004V4.1504V4.8004ZM0.650569 6.12516C0.291584 6.12516 0.000568688 6.41618 0.000568688 6.77516C0.000568688 7.13415 0.291584 7.42516 0.650569 7.42516V6.77516V6.12516ZM4.15068 7.42516C4.50966 7.42516 4.80068 7.13415 4.80068 6.77516C4.80068 6.41618 4.50966 6.12516 4.15068 6.12516V6.77516V7.42516ZM11.5881 1.7504C11.2291 1.7504 10.9381 2.04142 10.9381 2.4004C10.9381 2.75939 11.2291 3.0504 11.5881 3.0504V2.4004V1.7504ZM17.0339 4.70128L16.4616 5.00945L16.4616 5.00948L17.0339 4.70128ZM15.6101 2.70991L15.9434 2.15187V2.15187L15.6101 2.70991ZM15.5265 12.9003H14.8765C14.8765 13.5079 14.3839 14.0004 13.7764 14.0004V14.6504V15.3004C15.1019 15.3004 16.1764 14.2259 16.1764 12.9003H15.5265ZM13.7764 14.6504V14.0004C13.1689 14.0004 12.6763 13.5079 12.6763 12.9003H12.0263H11.3763C11.3763 14.2259 12.4509 15.3004 13.7764 15.3004V14.6504ZM12.0263 12.9003H12.6763C12.6763 12.2928 13.1689 11.8003 13.7764 11.8003V11.1503V10.5003C12.4509 10.5003 11.3763 11.5748 11.3763 12.9003H12.0263ZM13.7764 11.1503V11.8003C14.3839 11.8003 14.8765 12.2928 14.8765 12.9003H15.5265H16.1764C16.1764 11.5748 15.1019 10.5003 13.7764 10.5003V11.1503ZM6.77665 12.9005H6.12665C6.12665 13.508 5.63414 14.0005 5.0266 14.0005V14.6505V15.3005C6.35211 15.3005 7.42665 14.226 7.42665 12.9005H6.77665ZM5.0266 14.6505V14.0005C4.41906 14.0005 3.92655 13.508 3.92655 12.9005H3.27655H2.62655C2.62655 14.226 3.70109 15.3005 5.0266 15.3005V14.6505ZM3.27655 12.9005H3.92655C3.92655 12.2929 4.41906 11.8004 5.0266 11.8004V11.1504V10.5004C3.70109 10.5004 2.62655 11.5749 2.62655 12.9005H3.27655ZM5.0266 11.1504V11.8004C5.63414 11.8004 6.12665 12.2929 6.12665 12.9005H6.77665H7.42665C7.42665 11.5749 6.35211 10.5004 5.0266 10.5004V11.1504ZM18.1509 6.77558H17.5009V8.52563H18.1509H18.8009V6.77558H18.1509ZM14.0383 6.77558V7.42558H18.1509V6.77558V6.12558H14.0383V6.77558ZM18.1509 8.52563H17.5009C17.5009 9.57524 17.4995 10.297 17.4266 10.8394C17.3562 11.363 17.23 11.621 17.0506 11.8004L17.5102 12.26L17.9698 12.7197C18.4311 12.2584 18.6253 11.6804 18.715 11.0126C18.8023 10.3635 18.8009 9.53848 18.8009 8.52563H18.1509ZM7.91311 0.650391V1.30039C8.94091 1.30039 9.30065 1.30841 9.57348 1.39706L9.77434 0.778871L9.9752 0.160684C9.45718 -0.00762862 8.83972 0.000390649 7.91311 0.000390649V0.650391ZM11.5882 4.3255H12.2382C12.2382 3.39889 12.2462 2.78143 12.0779 2.26341L11.4597 2.46428L10.8416 2.66514C10.9302 2.93797 10.9382 3.29771 10.9382 4.3255H11.5882ZM9.77434 0.778871L9.57348 1.39706C10.1748 1.59243 10.6462 2.06385 10.8416 2.66514L11.4597 2.46428L12.0779 2.26342C11.754 1.26636 10.9723 0.484649 9.9752 0.160685L9.77434 0.778871ZM11.5882 4.3255H10.9382C10.9382 4.92638 10.9302 5.38097 11.0557 5.76718L11.6739 5.56632L12.2921 5.36546C12.2462 5.22444 12.2382 5.02756 12.2382 4.3255H11.5882ZM14.0383 6.77558V6.12558C13.3362 6.12558 13.1394 6.11756 12.9983 6.07174L12.7975 6.68992L12.5966 7.30811C12.9828 7.4336 13.4374 7.42558 14.0383 7.42558V6.77558ZM11.6739 5.56632L11.0557 5.76718C11.2931 6.49785 11.866 7.0707 12.5966 7.30811L12.7975 6.68992L12.9983 6.07174C12.6634 5.96292 12.4009 5.70036 12.2921 5.36546L11.6739 5.56632ZM3.27547 12.8767L3.30783 12.2275C2.36654 12.1805 1.9913 12.041 1.75073 11.8004L1.29111 12.26L0.831495 12.7197C1.44298 13.3311 2.26508 13.4771 3.24311 13.5259L3.27547 12.8767ZM12.0263 12.9003L12.0263 12.2503L6.77553 12.2508L6.77558 12.9008L6.77563 13.5508L12.0264 13.5503L12.0263 12.9003ZM15.5258 12.8767L15.5582 13.5259C16.5362 13.4771 17.3583 13.3311 17.9698 12.7197L17.5102 12.26L17.0506 11.8004C16.81 12.041 16.4348 12.1805 15.4935 12.2275L15.5258 12.8767ZM0.650391 0.650391V1.30039H7.91311V0.650391V0.000390649H0.650391V0.650391ZM0.674498 10.2757L0.0253041 10.308C0.0740557 11.2861 0.220013 12.1082 0.831495 12.7197L1.29111 12.26L1.75073 11.8004C1.51017 11.5599 1.37061 11.1846 1.32369 10.2433L0.674498 10.2757ZM0.650569 4.1504V4.8004H5.90073V4.1504V3.5004H0.650569V4.1504ZM0.650569 6.77516V7.42516H4.15068V6.77516V6.12516H0.650569V6.77516ZM11.5881 2.4004V3.0504H13.1817V2.4004V1.7504H11.5881V2.4004ZM17.0339 4.70128L16.4616 5.00948L17.5786 7.08377L18.1509 6.77558L18.7232 6.46738L17.6062 4.39309L17.0339 4.70128ZM13.1817 2.4004V3.0504C13.8314 3.0504 14.2708 3.05116 14.6138 3.0858C14.9422 3.11896 15.1281 3.17913 15.2768 3.26794L15.6101 2.70991L15.9434 2.15187C15.5739 1.93117 15.1823 1.83659 14.7444 1.79238C14.3211 1.74964 13.8054 1.7504 13.1817 1.7504V2.4004ZM17.0339 4.70128L17.6062 4.39312C17.3105 3.84393 17.0666 3.3895 16.8283 3.03709C16.5818 2.67251 16.3129 2.37257 15.9434 2.15187L15.6101 2.70991L15.2768 3.26794C15.4254 3.35675 15.5665 3.49187 15.7514 3.7653C15.9445 4.05088 16.1535 4.43739 16.4616 5.00945L17.0339 4.70128Z" fill="#141414" fillOpacity="0.8" />
                </svg>
                Delivery &amp; Return
              </button>
              <button type="button" className="aq-product-details-action-sm-btn" data-bs-target="#exampleModalToggle6" data-bs-toggle="modal">
                <svg xmlns="http://www.w3.org/2000/svg" width={15} height={16} viewBox="0 0 15 16" fill="none">
                  <path d="M11.2504 4.95C12.4102 4.95 13.3504 4.0098 13.3504 2.85C13.3504 1.6902 12.4102 0.75 11.2504 0.75C10.0906 0.75 9.15039 1.6902 9.15039 2.85C9.15039 4.0098 10.0906 4.95 11.2504 4.95Z" stroke="#141414" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2.85 9.85039C4.0098 9.85039 4.95 8.91019 4.95 7.75039C4.95 6.59059 4.0098 5.65039 2.85 5.65039C1.6902 5.65039 0.75 6.59059 0.75 7.75039C0.75 8.91019 1.6902 9.85039 2.85 9.85039Z" stroke="#141414" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M11.2504 14.7498C12.4102 14.7498 13.3504 13.8096 13.3504 12.6498C13.3504 11.49 12.4102 10.5498 11.2504 10.5498C10.0906 10.5498 9.15039 11.49 9.15039 12.6498C9.15039 13.8096 10.0906 14.7498 11.2504 14.7498Z" stroke="#141414" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4.66309 8.80664L9.44409 11.5926" stroke="#141414" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9.43709 3.90723L4.66309 6.69323" stroke="#141414" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Share
              </button>
            </div>
            {/* product-message */}
            <div className="aq-product-details-product-meta mb-30">
              <div className="aq-product-details-product-meta-info"><span>SKU:</span> {product.sku}</div>
              <div className="aq-product-details-product-meta-info"><span>Available:</span> {product.available}</div>
              <div className="aq-product-details-product-meta-info"><span>Categories:</span> {product.category}</div>
            </div>
            {/* product-message */}
            <div className="aq-product-details-payment d-flex align-items-center justify-content-between mb-30">
              <p>Guaranteed safe <br /> and secure checkout</p>
              <img src="/assets/img/payment/payment.png"  />
            </div>
            <div className="aq-product-details-faq">
              <div className="aq-faq-wrap">
                <div className="accordion" id="accordionExample">
                  <div className="accordion-items">
                    <div className="accordion-header">
                      <button className="accordion-buttons collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                        Description
                        <span className="aq-faq-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" width={6} height={10} viewBox="0 0 6 10" fill="none">
                            <path d="M0.599609 8.59961L4.59961 4.59961L0.599609 0.599609" stroke="#6C6C6C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </button>
                    </div>
                    <div id="collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                      <div className="accordion-body">
                        <div className="aq-product-details-faq-padding pb-30">
                          <p>
                            At vero eos et accusamus et iusto odio dignissimos ducimus qui
                            blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestiasexcepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum
                          </p>
                        </div>
                        <div className="aq-product-details-faq-list">
                          <h4 className="aq-product-details-faq-list-title">Features</h4>
                          <ul>
                            <li>Cutaway collar</li>
                            <li>Chest patch pocket</li>
                            <li>Babaton embroidered crest</li>
                            <li>Adjustable sleeve tabs</li>
                          </ul>
                        </div>
                        <div className="aq-product-details-faq-list">
                          <h4 className="aq-product-details-faq-list-title">Composition</h4>
                          <ul>
                            <li>Care: Hand wash</li>
                            <li>Content: 100% LENZING™ ECOVERO™ Viscose</li>
                            <li>Imported</li>
                          </ul>
                        </div>
                        <div className="aq-product-details-faq-list">
                          <h4 className="aq-product-details-faq-list-title">Washing Instructions</h4>
                          <img className="mb-10" src="/assets/img/others/washing.png"  />
                          <p>Machine wash, no ironing, don’t dry clean, don’t tumble dry</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-items">
                    <div className="accordion-header">
                      <button className="accordion-buttons collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                        Additional Information
                        <span className="aq-faq-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" width={6} height={10} viewBox="0 0 6 10" fill="none">
                            <path d="M0.599609 8.59961L4.59961 4.59961L0.599609 0.599609" stroke="#6C6C6C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </button>
                    </div>
                    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                      <div className="accordion-body">
                        <div className="product-details-additional-info mb-20">
                          <table>
                            <tbody>
                              <tr>
                                <td>Brand</td>
                                <td>Sulwhasoo</td>
                              </tr>
                              <tr>
                                <td>Color</td>
                                <td>Orange, Dark, Pink</td>
                              </tr>
                              <tr>
                                <td>Use for</td>
                                <td>Whole Body</td>
                              </tr>
                              <tr>
                                <td>Product Dimensions</td>
                                <td>2.04 x 2.66 x 5.4 inches; 1.7 Ounces</td>
                              </tr>
                              <tr>
                                <td>Item Volume</td>
                                <td>50 Milliliters</td>
                              </tr>
                              <tr>
                                <td>Item Form</td>
                                <td>Cream</td>
                              </tr>
                              <tr>
                                <td>Country of Origin</td>
                                <td>USA</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-items">
                    <div className="accordion-header">
                      <button className="accordion-buttons collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                        Shipping and Returns
                        <span className="aq-faq-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" width={6} height={10} viewBox="0 0 6 10" fill="none">
                            <path d="M0.599609 8.59961L4.59961 4.59961L0.599609 0.599609" stroke="#6C6C6C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </button>
                    </div>
                    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                      <div className="accordion-body">
                        <div className="aq-product-details-faq-padding mb-20">
                          <p className="pb-20">
                            We offer fast and reliable shipping for all our clothing items. Orders are processed within <span>1-2 business days</span>&nbsp;and shipped via standard delivery, which typically takes 3-5 business days.
                          </p>
                          <p>
                            Express shipping options are also available at checkout for an additional fee, ensuring your fashion essentials arrive even sooner. Enjoy&nbsp;<span>free shipping</span>&nbsp;on orders&nbsp;<span>over $150.</span> For any questions regarding your order, please contact our customer service team for assistance.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-items">
                    <div className="accordion-header">
                      <button className="accordion-buttons collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                        Reviews(4)
                        <span className="aq-faq-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" width={6} height={10} viewBox="0 0 6 10" fill="none">
                            <path d="M0.599609 8.59961L4.59961 4.59961L0.599609 0.599609" stroke="#6C6C6C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </button>
                    </div>
                    <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                      <div className="accordion-body">
                        <div className="product-details-review-list mb-40">
                          <div className="product-details-review-avater d-flex align-items-start">
                            <div className="product-details-review-avater-thumb">
                              <a href="#">
                                <img src="/assets/img/avater/avater-1.jpg"  />
                              </a>
                            </div>
                            <div className="product-details-review-avater-content">
                              <div className="product-details-review-avater-rating d-flex align-items-center">
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                              </div>
                              <h3 className="product-details-review-avater-title">Eleanor Fant</h3>
                              <span className="product-details-review-avater-meta">06 March, 2023 </span>
                              <div className="product-details-review-avater-comment">
                                <p>Designed very similarly to the nearly double priced Galaxy tab S6, with the only removal being.</p>
                              </div>
                            </div>
                          </div>
                          <div className="product-details-review-avater d-flex align-items-start">
                            <div className="product-details-review-avater-thumb">
                              <a href="#">
                                <img src="/assets/img/avater/avater-2.jpg"  />
                              </a>
                            </div>
                            <div className="product-details-review-avater-content">
                              <div className="product-details-review-avater-rating d-flex align-items-center">
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                              </div>
                              <h3 className="product-details-review-avater-title">Orio Madrid</h3>
                              <span className="product-details-review-avater-meta">06 January, 2026</span>
                              <div className="product-details-review-avater-comment">
                                <p>This review is for the Samsung Tab S6 Lite, 64gb wifi in blue. purchased this product performed.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="product-details-review-form mb-20">
                          <h3 className="product-details-review-form-title mb-5">Add a review</h3>
                          <p className="mb-5">Your email address will not be published. Required fields are marked *</p>
                          <form action="#">
                            <div className="product-details-review-form-rating d-flex align-items-center mb-5">
                              <p>Your Rating :</p>
                              <div className="product-details-review-form-rating-icon d-flex align-items-center">
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                                <span>
                                  <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none">
                                    <path d="M9.55008 7.09107C9.3947 7.24165 9.32331 7.45942 9.3587 7.673L9.89203 10.6246C9.93703 10.8748 9.83144 11.1279 9.62207 11.2725C9.4169 11.4225 9.14393 11.4405 8.92016 11.3205L6.26311 9.9347C6.17072 9.88551 6.06813 9.85911 5.96315 9.85611H5.80057C5.74417 9.86451 5.68898 9.88251 5.63859 9.9101L2.98094 11.3025C2.84955 11.3685 2.70077 11.3919 2.55499 11.3685C2.19984 11.3013 1.96287 10.963 2.02106 10.606L2.55499 7.6544C2.59039 7.43903 2.519 7.22006 2.36362 7.06708L0.1973 4.96735C0.0161234 4.79157 -0.0468684 4.52761 0.0359208 4.28944C0.11631 4.05187 0.321483 3.87849 0.569251 3.8395L3.55086 3.40695C3.77763 3.38356 3.97681 3.24558 4.07879 3.0416L5.39262 0.347955C5.42382 0.287962 5.46401 0.23277 5.51261 0.185976L5.5666 0.143981C5.59479 0.112785 5.62719 0.0869886 5.66319 0.0659914L5.72858 0.0419945L5.83056 0H6.08313C6.3087 0.0233969 6.50728 0.158379 6.61106 0.359953L7.94229 3.0416C8.03828 3.23778 8.22485 3.37396 8.44022 3.40695L11.4218 3.8395C11.6738 3.87549 11.8844 4.04947 11.9678 4.28944C12.0464 4.53001 11.9786 4.79397 11.7938 4.96735L9.55008 7.09107Z" fill="currentcolor" />
                                  </svg>
                                </span>
                              </div>
                            </div>
                            <div className="product-details-review-input-wrapper">
                              <div className="product-details-review-input-box">
                                <label className="aq-form-label" htmlFor="msg">Your Review *</label>
                                <textarea className="aq-form-control brr-0" id="msg" name="msg" placeholder="Write your review here..." defaultValue={""} />
                              </div>
                              <div className="product-details-review-input-box">
                                <label className="aq-form-label" htmlFor="name">Your Name*</label>
                                <input className="aq-form-control brr-0" name="name" id="name" type="text" placeholder="bazaro" />
                              </div>
                              <div className="product-details-review-input-box">
                                <label className="aq-form-label" htmlFor="email">Your Email*</label>
                                <input className="aq-form-control brr-0" name="email" id="email" type="email" placeholder="bazaro@mail.com" />
                              </div>
                            </div>
                            <div className="product-details-review-suggetions mb-20">
                              <div className="product-details-review-remeber">
                                <input className="aq-form-checkbox" id="remeber" type="checkbox" />
                                <label className="aq-form-checkbox-label" htmlFor="remeber">Save my name, email, and website in this browser for the next time I comment.</label>
                              </div>
                            </div>
                            <div className="product-details-review-btn-wrapper">
                              <button className="aq-btn-black">Submit Review</button>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* product details area end */}
  {/* saller area start */}
  <div className="aqf-seller-area pb-40 fix">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-xl-10">
          <div className="aqf-seller-title-box text-center mb-50">
            <h4 className="aq-section-title fs-38 ff-satoshi-med mb-15">Related Product</h4>
          </div>
        </div>
      </div>
      <div className="aq-product-slide-wrap p-relative">
        <div className="aq-product-arrow">
          <button className="aq-product-prev">
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width={7} height={12} viewBox="0 0 7 12" fill="none">
                <path d="M5.75 10.75L0.75 5.75L5.75 0.75" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
          <button className="aq-product-next">
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width={7} height={12} viewBox="0 0 7 12" fill="none">
                <path d="M0.75 10.75L5.75 5.75L0.75 0.75" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </div>
        <div className="swiper aq-product-active shop-related-grid">
          <div className="swiper-wrapper">
            <div className="swiper-slide">
              <div className="aq-product-item aq-product-main mb-60" data-lazy="true">
                <div className="aq-product-thumb aq-img-hover-wrap p-relative mb-10">
                  <div className="aq-product-badge">
                    <span className="clr-sale">-10%</span>
                  </div>
                  <div className="aq-product-action">
                    <button type="button" className="aq-product-action-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" fill="none">
                        <path d="M6.19751 0.75L3.30151 3.654M11.3015 0.75L14.1975 3.654M6.95776 10.3501V13.1901M10.6375 10.3501V13.1901M1.94997 7.14993L3.07797 14.0619C3.33397 15.6139 3.94997 16.7499 6.23796 16.7499H11.062C13.55 16.7499 13.918 15.6619 14.206 14.1579L15.55 7.14993M0.75 5.42996C0.75 3.94996 1.542 3.82996 2.526 3.82996H14.974C15.958 3.82996 16.75 3.94996 16.75 5.42996C16.75 7.14996 15.958 7.02996 14.974 7.02996H2.526C1.542 7.02996 0.75 7.14996 0.75 5.42996Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>                                          
                      <span className="aq-tooltip-item">Add to Cart</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-tooltip" data-bs-toggle="modal" data-bs-target="#producQuickViewModal">
                      <svg xmlns="http://www.w3.org/2000/svg" width={19} height={16} viewBox="0 0 19 16" fill="none">
                        <path d="M12.0557 7.75429C12.0557 9.42922 10.7022 10.7827 9.0273 10.7827C7.35238 10.7827 5.99891 9.42922 5.99891 7.75429C5.99891 6.07937 7.35238 4.72589 9.0273 4.72589C10.7022 4.72589 12.0557 6.07937 12.0557 7.75429Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.02734 14.75C12.0134 14.75 14.7965 12.9905 16.7337 9.94517C17.495 8.75242 17.495 6.74758 16.7337 5.55483C14.7965 2.50952 12.0134 0.75 9.02734 0.75C6.04124 0.75 3.25816 2.50952 1.321 5.55483C0.559668 6.74758 0.559668 8.75242 1.321 9.94517C3.25816 12.9905 6.04124 14.75 9.02734 14.75Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>                                                                      
                      <span className="aq-tooltip-item">Quick View</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-wishlist-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={16} viewBox="0 0 18 16" fill="none">
                        <path d="M14.7197 1.52347C12.5744 0.244089 10.7019 0.759666 9.57712 1.58092C9.11591 1.91766 8.88531 2.08602 8.74963 2.08602C8.61396 2.08602 8.38336 1.91766 7.92215 1.58092C6.79733 0.759666 4.9249 0.244089 2.77958 1.52347C-0.0359114 3.20253 -0.67299 8.7418 5.82126 13.4151C7.05821 14.3052 7.67668 14.7502 8.74963 14.7502C9.82258 14.7502 10.4411 14.3052 11.678 13.4151C18.1723 8.7418 17.5352 3.20253 14.7197 1.52347Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>                                                                               
                      <span className="aq-tooltip-item">Add To Wishlist</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-compare-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={14} viewBox="0 0 16 14" fill="none">
                        <path d="M11.6755 5.91828L14.2612 3.33412M14.2612 3.33412L11.6755 0.75M14.2612 3.33412L1.74999 3.33374M3.33562 8.07153L0.75 10.6557L3.33562 13.2398M13.7724 10.75H1.26122" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>                                                                          
                      <span className="aq-tooltip-item">Add To Compare</span>
                    </button>
                  </div>
                  <a href="#">
                    <img className="lazyload aq-product-img" src="/assets/img/cycle/product/product-1/product-1.jpg"  />
                    <img className="aq-img-hover lazyload" src="/assets/img/cycle/product/product-1/product-hover.jpg"  />
                  </a>
                </div>
                <div className="aq-product-content text-center">
                  <div className="aq-product-ratting">
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                  </div>
                  <h4 className="aq-product-title mb-10"><a href="#">Slim-Fit Crew in Cozy Waffle</a></h4>
                  <div className="aq-product-price">
                    <ins><span className="aq-product-new-price">$79.00</span></ins>
                    <del><span className="aq-product-old-price">$99.00</span></del>
                  </div>
                  <div className="aq-product-color">
                    <ul>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch active">
                        <span className="aq-tooltip-item">Crater Brown</span>
                        <span className="aq-product-color-value" data-bg-color="#491D25" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-1/product-1.jpg" src="/assets/img/cycle/product/product-1/product-1.jpg" alt="image-product" />
                      </li>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch">
                        <span className="aq-tooltip-item">Jungle Green</span>
                        <span className="aq-product-color-value" data-bg-color="#212121" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-1/product-4.jpg" src="/assets/img/cycle/product/product-1/product-4.jpg" alt="image-product" />
                      </li>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch">
                        <span className="aq-tooltip-item">Coffee</span>
                        <span className="aq-product-color-value" data-bg-color="#A6794B" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-1/product-3.jpg" src="/assets/img/cycle/product/product-1/product-3.jpg" alt="image-product" />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="aq-product-item aq-product-main mb-60" data-lazy="true">
                <div className="aq-product-thumb aq-img-hover-wrap p-relative mb-10">
                  <div className="aq-product-badge">
                    <span className="clr-hot">Hot</span>
                  </div>
                  <div className="aq-product-action">
                    <button type="button" className="aq-product-action-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" fill="none">
                        <path d="M6.19751 0.75L3.30151 3.654M11.3015 0.75L14.1975 3.654M6.95776 10.3501V13.1901M10.6375 10.3501V13.1901M1.94997 7.14993L3.07797 14.0619C3.33397 15.6139 3.94997 16.7499 6.23796 16.7499H11.062C13.55 16.7499 13.918 15.6619 14.206 14.1579L15.55 7.14993M0.75 5.42996C0.75 3.94996 1.542 3.82996 2.526 3.82996H14.974C15.958 3.82996 16.75 3.94996 16.75 5.42996C16.75 7.14996 15.958 7.02996 14.974 7.02996H2.526C1.542 7.02996 0.75 7.14996 0.75 5.42996Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>                                          
                      <span className="aq-tooltip-item">Add to Cart</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-tooltip" data-bs-toggle="modal" data-bs-target="#producQuickViewModal">
                      <svg xmlns="http://www.w3.org/2000/svg" width={19} height={16} viewBox="0 0 19 16" fill="none">
                        <path d="M12.0557 7.75429C12.0557 9.42922 10.7022 10.7827 9.0273 10.7827C7.35238 10.7827 5.99891 9.42922 5.99891 7.75429C5.99891 6.07937 7.35238 4.72589 9.0273 4.72589C10.7022 4.72589 12.0557 6.07937 12.0557 7.75429Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.02734 14.75C12.0134 14.75 14.7965 12.9905 16.7337 9.94517C17.495 8.75242 17.495 6.74758 16.7337 5.55483C14.7965 2.50952 12.0134 0.75 9.02734 0.75C6.04124 0.75 3.25816 2.50952 1.321 5.55483C0.559668 6.74758 0.559668 8.75242 1.321 9.94517C3.25816 12.9905 6.04124 14.75 9.02734 14.75Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>                                                                      
                      <span className="aq-tooltip-item">Quick View</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-wishlist-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={16} viewBox="0 0 18 16" fill="none">
                        <path d="M14.7197 1.52347C12.5744 0.244089 10.7019 0.759666 9.57712 1.58092C9.11591 1.91766 8.88531 2.08602 8.74963 2.08602C8.61396 2.08602 8.38336 1.91766 7.92215 1.58092C6.79733 0.759666 4.9249 0.244089 2.77958 1.52347C-0.0359114 3.20253 -0.67299 8.7418 5.82126 13.4151C7.05821 14.3052 7.67668 14.7502 8.74963 14.7502C9.82258 14.7502 10.4411 14.3052 11.678 13.4151C18.1723 8.7418 17.5352 3.20253 14.7197 1.52347Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>                                                                               
                      <span className="aq-tooltip-item">Add To Wishlist</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-compare-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={14} viewBox="0 0 16 14" fill="none">
                        <path d="M11.6755 5.91828L14.2612 3.33412M14.2612 3.33412L11.6755 0.75M14.2612 3.33412L1.74999 3.33374M3.33562 8.07153L0.75 10.6557L3.33562 13.2398M13.7724 10.75H1.26122" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>                                                                          
                      <span className="aq-tooltip-item">Add To Compare</span>
                    </button>
                  </div>
                  <a href="#">
                    <img className="lazyload aq-product-img" src="/assets/img/cycle/product/product-2/product-3.jpg"  />
                    <img className="aq-img-hover lazyload" src="/assets/img/cycle/product/product-2/product-hover-2.jpg"  />
                  </a>
                </div>
                <div className="aq-product-content text-center">
                  <div className="aq-product-ratting">
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                  </div>
                  <h4 className="aq-product-title mb-10"><a href="#">Sweater in Everyday Cotton</a></h4>
                  <div className="aq-product-price">
                    <ins><span className="aq-product-new-price">$79.00</span></ins>
                  </div>
                  <div className="aq-product-color">
                    <ul>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch active">
                        <span className="aq-tooltip-item">Rodeo Dust</span>
                        <span className="aq-product-color-value" data-bg-color="#C8B4A3" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-2/product-1.jpg" src="/assets/img/cycle/product/product-2/product-1.jpg" alt="image-product" />
                      </li>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch">
                        <span className="aq-tooltip-item">Pinkish Brown</span>
                        <span className="aq-product-color-value" data-bg-color="#B3796E" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-2/product-2.jpg" src="/assets/img/cycle/product/product-2/product-2.jpg" alt="image-product" />
                      </li>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch">
                        <span className="aq-tooltip-item">Rodeo Dust</span>
                        <span className="aq-product-color-value" data-bg-color="#C5B09C" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-2/product-3.jpg" src="/assets/img/cycle/product/product-2/product-3.jpg" alt="image-product" />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="aq-product-item aq-product-main mb-60" data-lazy="true">
                <div className="aq-product-thumb aq-img-hover-wrap p-relative mb-10">
                  <div className="aq-product-badge">
                    <span className="clr-new">New</span>
                  </div>
                  <div className="aq-product-action">
                    <button type="button" className="aq-product-action-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" fill="none">
                        <path d="M6.19751 0.75L3.30151 3.654M11.3015 0.75L14.1975 3.654M6.95776 10.3501V13.1901M10.6375 10.3501V13.1901M1.94997 7.14993L3.07797 14.0619C3.33397 15.6139 3.94997 16.7499 6.23796 16.7499H11.062C13.55 16.7499 13.918 15.6619 14.206 14.1579L15.55 7.14993M0.75 5.42996C0.75 3.94996 1.542 3.82996 2.526 3.82996H14.974C15.958 3.82996 16.75 3.94996 16.75 5.42996C16.75 7.14996 15.958 7.02996 14.974 7.02996H2.526C1.542 7.02996 0.75 7.14996 0.75 5.42996Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>                                          
                      <span className="aq-tooltip-item">Add to Cart</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-tooltip" data-bs-toggle="modal" data-bs-target="#producQuickViewModal">
                      <svg xmlns="http://www.w3.org/2000/svg" width={19} height={16} viewBox="0 0 19 16" fill="none">
                        <path d="M12.0557 7.75429C12.0557 9.42922 10.7022 10.7827 9.0273 10.7827C7.35238 10.7827 5.99891 9.42922 5.99891 7.75429C5.99891 6.07937 7.35238 4.72589 9.0273 4.72589C10.7022 4.72589 12.0557 6.07937 12.0557 7.75429Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.02734 14.75C12.0134 14.75 14.7965 12.9905 16.7337 9.94517C17.495 8.75242 17.495 6.74758 16.7337 5.55483C14.7965 2.50952 12.0134 0.75 9.02734 0.75C6.04124 0.75 3.25816 2.50952 1.321 5.55483C0.559668 6.74758 0.559668 8.75242 1.321 9.94517C3.25816 12.9905 6.04124 14.75 9.02734 14.75Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>                                                                      
                      <span className="aq-tooltip-item">Quick View</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-wishlist-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={16} viewBox="0 0 18 16" fill="none">
                        <path d="M14.7197 1.52347C12.5744 0.244089 10.7019 0.759666 9.57712 1.58092C9.11591 1.91766 8.88531 2.08602 8.74963 2.08602C8.61396 2.08602 8.38336 1.91766 7.92215 1.58092C6.79733 0.759666 4.9249 0.244089 2.77958 1.52347C-0.0359114 3.20253 -0.67299 8.7418 5.82126 13.4151C7.05821 14.3052 7.67668 14.7502 8.74963 14.7502C9.82258 14.7502 10.4411 14.3052 11.678 13.4151C18.1723 8.7418 17.5352 3.20253 14.7197 1.52347Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>                                                                               
                      <span className="aq-tooltip-item">Add To Wishlist</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-compare-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={14} viewBox="0 0 16 14" fill="none">
                        <path d="M11.6755 5.91828L14.2612 3.33412M14.2612 3.33412L11.6755 0.75M14.2612 3.33412L1.74999 3.33374M3.33562 8.07153L0.75 10.6557L3.33562 13.2398M13.7724 10.75H1.26122" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>                                                                          
                      <span className="aq-tooltip-item">Add To Compare</span>
                    </button>
                  </div>
                  <a href="#">
                    <img className="lazyload aq-product-img" src="/assets/img/cycle/product/product-3/product-3.jpg"  />
                    <img className="aq-img-hover lazyload" src="/assets/img/cycle/product/product-3/product-hover-2.jpg"  />
                  </a>
                </div>
                <div className="aq-product-content text-center">
                  <div className="aq-product-ratting">
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                  </div>
                  <h4 className="aq-product-title mb-10"><a href="#">Fitted Waffle Texture Crew</a></h4>
                  <div className="aq-product-price">
                    <ins><span className="aq-product-new-price">$54.00</span></ins>
                  </div>
                  <div className="aq-product-color">
                    <ul>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch active">
                        <span className="aq-tooltip-item">Stone</span>
                        <span className="aq-product-color-value" data-bg-color="#B4A38A" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-3/product-1.jpg" src="/assets/img/cycle/product/product-3/product-1.jpg" alt="image-product" />
                      </li>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch">
                        <span className="aq-tooltip-item">Heavy Metal</span>
                        <span className="aq-product-color-value" data-bg-color="#2F2D2A" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-3/product-2.jpg" src="/assets/img/cycle/product/product-3/product-2.jpg" alt="image-product" />
                      </li>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch">
                        <span className="aq-tooltip-item">Satin Linen</span>
                        <span className="aq-product-color-value" data-bg-color="#F1E2D4" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-3/product-3.jpg" src="/assets/img/cycle/product/product-3/product-3.jpg" alt="image-product" />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="swiper-slide">
              <div className="aq-product-item aq-product-main mb-60" data-lazy="true">
                <div className="aq-product-thumb aq-img-hover-wrap p-relative mb-10">
                  <div className="aq-product-badge">
                    <span className="clr-hot">Hot</span>
                  </div>
                  <div className="aq-product-action">
                    <button type="button" className="aq-product-action-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" fill="none">
                        <path d="M6.19751 0.75L3.30151 3.654M11.3015 0.75L14.1975 3.654M6.95776 10.3501V13.1901M10.6375 10.3501V13.1901M1.94997 7.14993L3.07797 14.0619C3.33397 15.6139 3.94997 16.7499 6.23796 16.7499H11.062C13.55 16.7499 13.918 15.6619 14.206 14.1579L15.55 7.14993M0.75 5.42996C0.75 3.94996 1.542 3.82996 2.526 3.82996H14.974C15.958 3.82996 16.75 3.94996 16.75 5.42996C16.75 7.14996 15.958 7.02996 14.974 7.02996H2.526C1.542 7.02996 0.75 7.14996 0.75 5.42996Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>                                          
                      <span className="aq-tooltip-item">Add to Cart</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-tooltip" data-bs-toggle="modal" data-bs-target="#producQuickViewModal">
                      <svg xmlns="http://www.w3.org/2000/svg" width={19} height={16} viewBox="0 0 19 16" fill="none">
                        <path d="M12.0557 7.75429C12.0557 9.42922 10.7022 10.7827 9.0273 10.7827C7.35238 10.7827 5.99891 9.42922 5.99891 7.75429C5.99891 6.07937 7.35238 4.72589 9.0273 4.72589C10.7022 4.72589 12.0557 6.07937 12.0557 7.75429Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.02734 14.75C12.0134 14.75 14.7965 12.9905 16.7337 9.94517C17.495 8.75242 17.495 6.74758 16.7337 5.55483C14.7965 2.50952 12.0134 0.75 9.02734 0.75C6.04124 0.75 3.25816 2.50952 1.321 5.55483C0.559668 6.74758 0.559668 8.75242 1.321 9.94517C3.25816 12.9905 6.04124 14.75 9.02734 14.75Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>                                                                      
                      <span className="aq-tooltip-item">Quick View</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-wishlist-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={16} viewBox="0 0 18 16" fill="none">
                        <path d="M14.7197 1.52347C12.5744 0.244089 10.7019 0.759666 9.57712 1.58092C9.11591 1.91766 8.88531 2.08602 8.74963 2.08602C8.61396 2.08602 8.38336 1.91766 7.92215 1.58092C6.79733 0.759666 4.9249 0.244089 2.77958 1.52347C-0.0359114 3.20253 -0.67299 8.7418 5.82126 13.4151C7.05821 14.3052 7.67668 14.7502 8.74963 14.7502C9.82258 14.7502 10.4411 14.3052 11.678 13.4151C18.1723 8.7418 17.5352 3.20253 14.7197 1.52347Z" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>                                                                               
                      <span className="aq-tooltip-item">Add To Wishlist</span>
                    </button>
                    <button type="button" className="aq-product-action-btn aq-compare-btn aq-tooltip">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={14} viewBox="0 0 16 14" fill="none">
                        <path d="M11.6755 5.91828L14.2612 3.33412M14.2612 3.33412L11.6755 0.75M14.2612 3.33412L1.74999 3.33374M3.33562 8.07153L0.75 10.6557L3.33562 13.2398M13.7724 10.75H1.26122" stroke="currentcolor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>                                                                          
                      <span className="aq-tooltip-item">Add To Compare</span>
                    </button>
                  </div>
                  <a href="#">
                    <img className="lazyload aq-product-img" src="/assets/img/cycle/product/product-4/product-3.jpg"  />
                    <img className="aq-img-hover lazyload" src="/assets/img/cycle/product/product-4/product-hover-2.jpg"  />
                  </a>
                </div>
                <div className="aq-product-content text-center">
                  <div className="aq-product-ratting">
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                    <span>
                      <svg width={12} height={11} viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.21608 0.307961C5.38688 -0.102685 5.9686 -0.102684 6.1394 0.307962L7.34463 3.20568C7.41664 3.3788 7.57944 3.49709 7.76634 3.51207L10.8947 3.76287C11.338 3.79841 11.5178 4.35166 11.18 4.641L8.79653 6.68268C8.65414 6.80466 8.59195 6.99605 8.63546 7.17843L9.36364 10.2311C9.46684 10.6638 8.99621 11.0057 8.61666 10.7739L5.93837 9.13797C5.77836 9.04024 5.57712 9.04024 5.41711 9.13797L2.73882 10.7739C2.35927 11.0057 1.88865 10.6638 1.99184 10.2311L2.72003 7.17843C2.76353 6.99605 2.70135 6.80466 2.55895 6.68268L0.175492 4.641C-0.162276 4.35166 0.0174878 3.79841 0.460815 3.76287L3.58915 3.51207C3.77604 3.49709 3.93885 3.3788 4.01085 3.20568L5.21608 0.307961Z" fill="currentcolor" />
                      </svg>
                    </span>
                  </div>
                  <h4 className="aq-product-title mb-10"><a href="#">The Heavyweight Overshirt</a></h4>
                  <div className="aq-product-price">
                    <ins><span className="aq-product-new-price">$99.00</span></ins>
                  </div>
                  <div className="aq-product-color">
                    <ul>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch active">
                        <span className="aq-tooltip-item">Tealish Green</span>
                        <span className="aq-product-color-value" data-bg-color="#26322A" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-4/product-1.jpg" src="/assets/img/cycle/product/product-4/product-1.jpg" alt="image-product" />
                      </li>
                      <li className="aq-product-color-item aq-tooltip-top aq-color-swatch">
                        <span className="aq-tooltip-item">Thunder</span>
                        <span className="aq-product-color-value" data-bg-color="#2F2E35" />
                        <img className="lazyload" data-src="/assets/img/cycle/product/product-4/product-2.jpg" src="/assets/img/cycle/product/product-4/product-2.jpg" alt="image-product" />
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* saller area end */}
</main>



        
        </>
    )
}
export default Shop

