import { NextResponse } from "next/server"
import { DatabaseConfigurationError, getSupabaseAdmin } from "../../../src/lib/supabase"

export const dynamic = "force-dynamic"

export async function GET() {
  const checkedAt = new Date().toISOString()

  try {
    const supabase = getSupabaseAdmin()
    const [contactsResult, productsResult] = await Promise.all([
      supabase.from("contacts").select("id", { count: "exact", head: true }),
      supabase.from("products").select("id", { count: "exact", head: true }),
    ])

    if (contactsResult.error) throw contactsResult.error
    if (productsResult.error) throw productsResult.error

    return NextResponse.json({
      status: "ok",
      backend: "NextJS",
      database: "Supabase/PostgreSQL",
      connected: true,
      tables: {
        contacts: contactsResult.count ?? 0,
        products: productsResult.count ?? 0,
      },
      checkedAt,
    })
  } catch (error) {
    const configurationError = error instanceof DatabaseConfigurationError

    return NextResponse.json(
      {
        status: "error",
        backend: "NextJS",
        database: "Supabase/PostgreSQL",
        connected: false,
        message: configurationError
          ? error.message
          : "Không truy vấn được Supabase. Kiểm tra URL, secret key, bảng và quyền truy cập.",
        checkedAt,
      },
      { status: 503 }
    )
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 })
}
