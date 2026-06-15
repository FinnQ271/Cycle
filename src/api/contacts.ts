const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:3000"

export type ContactPayload = {
  fullName: string
  email: string
  subject: string
  message: string
  consent: boolean
  website?: string
}

export type ContactResponse = {
  message: string
  contact?: {
    id: string
    created_at: string
  }
  errors?: Record<string, string>
}

export async function submitContact(payload: ContactPayload): Promise<ContactResponse> {
  const response = await fetch(`${API_BASE_URL}/api/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  const data = (await response.json().catch(() => ({
    message: "Backend trả về dữ liệu không hợp lệ.",
  }))) as ContactResponse

  if (!response.ok) {
    throw new Error(data.message || `Gửi liên hệ thất bại (${response.status})`)
  }

  return data
}
