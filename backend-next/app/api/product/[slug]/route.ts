import { NextResponse } from "next/server"
import { products as fallbackProducts } from "../../../../src/data/products"
import { getSupabaseAdmin } from "../../../../src/lib/supabase"
import { productRowToProduct, type ProductRow } from "../../../../src/types/database"

type RouteContext = {
  params: Promise<{ slug: string }>
}

export const dynamic = "force-dynamic"

export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params

  try {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle()

    if (error) throw error

    if (!data) {
      return NextResponse.json({ message: "Không tìm thấy sản phẩm" }, { status: 404 })
    }

    return NextResponse.json({
      product: productRowToProduct(data as ProductRow),
      source: "supabase",
    })
  } catch (error) {
    console.error(`GET /api/product/${slug}:`, error)
    const product = fallbackProducts.find((item) => item.slug === slug)

    if (!product) {
      return NextResponse.json({ message: "Không tìm thấy sản phẩm" }, { status: 404 })
    }

    return NextResponse.json({
      product,
      source: "fallback",
      warning: "Không kết nối được Supabase, đang dùng dữ liệu dự phòng.",
    })
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 })
}
