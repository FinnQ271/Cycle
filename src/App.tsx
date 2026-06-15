import { useEffect, useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import ProductList from "./pages/ProductList"
import Shop from "./pages/Shop"

function App() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const handleLocationChange = () => {
      setPathname(window.location.pathname)
      window.scrollTo({
        top: 0,
        behavior: "auto",
      })
    }

    const handleLinkClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return

      const link = event.target.closest<HTMLAnchorElement>('a[href^="/"]')

      if (
        !link ||
        link.target === "_blank" ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.metaKey
      ) {
        return
      }

      const nextUrl = new URL(link.href, window.location.origin)

      if (nextUrl.origin !== window.location.origin) return

      event.preventDefault()

      window.history.pushState({}, "", nextUrl.pathname)
      setPathname(nextUrl.pathname)
    }

    document.addEventListener("click", handleLinkClick)
    window.addEventListener("popstate", handleLocationChange)

    return () => {
      document.removeEventListener("click", handleLinkClick)
      window.removeEventListener("popstate", handleLocationChange)
    }
  }, [])

  const currentPath = pathname.replace(/\/+$/, "") || "/"

  let page

  if (currentPath === "/contact") {
    page = <Contact />
  } else if (currentPath === "/shop") {
    page = <ProductList />
  } else if (currentPath.startsWith("/shop/")) {
    const slug = currentPath.substring("/shop/".length)
    page = <Shop slug={slug} />
  } else {
    page = <Home />
  }

  return (
    <>
      <Header />
      {page}
      <Footer />
    </>
  )
}

export default App