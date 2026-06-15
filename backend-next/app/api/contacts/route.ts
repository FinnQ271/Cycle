import { NextResponse } from "next/server"
import { DatabaseConfigurationError, getSupabaseAdmin } from "../../../src/lib/supabase"

export const dynamic = "force-dynamic"

type ContactRequest = {
  fullName?: unknown
  email?: unknown
  subject?: unknown
  message?: unknown
  consent?: unknown
  website?: unknown
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function validateContact(body: ContactRequest) {
  const fullName = text(body.fullName)
  const email = text(body.email).toLowerCase()
  const subject = text(body.subject)
  const message = text(body.message)
  const website = text(body.website)
  const consent = body.consent === true

  const errors: Record<string, string> = {}

  if (website) errors.website = "Dữ liệu không hợp lệ"
  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = "Họ tên phải có từ 2 đến 100 ký tự"
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
    errors.email = "Email không hợp lệ"
  }
  if (subject.length < 2 || subject.length > 200) {
    errors.subject = "Chủ đề phải có từ 2 đến 200 ký tự"
  }
  if (message.length < 10 || message.length > 5000) {
    errors.message = "Nội dung phải có từ 10 đến 5000 ký tự"
  }

  return {
    data: { fullName, email, subject, message, consent },
    errors,
    isValid: Object.keys(errors).length === 0,
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequest
    const result = validateContact(body)

    if (!result.isValid) {
      return NextResponse.json(
        { message: "Thông tin liên hệ chưa hợp lệ", errors: result.errors },
        { status: 400 }
      )
    }

    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from("contacts")
      .insert({
        full_name: result.data.fullName,
        email: result.data.email,
        subject: result.data.subject,
        message: result.data.message,
        consent: result.data.consent,
        user_agent: request.headers.get("user-agent"),
      })
      .select("id, created_at")
      .single()

    if (error) throw error

    return NextResponse.json(
      {
        message: "Gửi liên hệ thành công. Thông tin đã được lưu vào Supabase.",
        contact: data,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("POST /api/contacts:", error)

    if (error instanceof DatabaseConfigurationError) {
      return NextResponse.json(
        { message: "Backend chưa được cấu hình kết nối Supabase." },
        { status: 503 }
      )
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json({ message: "Dữ liệu JSON không hợp lệ." }, { status: 400 })
    }

    return NextResponse.json(
      { message: "Không thể lưu liên hệ. Vui lòng thử lại sau." },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  const configuredAdminKey = process.env.ADMIN_API_KEY
  const suppliedAdminKey = request.headers.get("x-admin-key")

  if (!configuredAdminKey || suppliedAdminKey !== configuredAdminKey) {
    return NextResponse.json({ message: "Không có quyền truy cập" }, { status: 401 })
  }

  try {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from("contacts")
      .select("id, full_name, email, subject, message, consent, status, created_at")
      .order("created_at", { ascending: false })
      .limit(100)

    if (error) throw error
    return NextResponse.json({ contacts: data ?? [] })
  } catch (error) {
    console.error("GET /api/contacts:", error)
    return NextResponse.json({ message: "Không thể lấy danh sách liên hệ" }, { status: 500 })
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204 })
}
