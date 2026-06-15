import { NextResponse } from "next/server"
import { products as fallbackProducts } from "../../../src/data/products"
import { getSupabaseAdmin } from "../../../src/lib/supabase"
import { productRowToProduct, type ProductRow } from "../../../src/types/database"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase.from("products").select("*").order("id")

    if (error) throw error

    const products = ((data ?? []) as ProductRow[]).map(productRowToProduct)
    return NextResponse.json({ products, source: "supabase" })
  } catch (error) {
    console.error("GET /api/products:", error)

    return NextResponse.json({
      products: fallbackProducts,
      source: "fallback",
      warning:
        "Backend chưa kết nối được Supabase nên đang trả dữ liệu dự phòng. Kiểm tra /api/health và file .env.local.",
    })
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 })
}
