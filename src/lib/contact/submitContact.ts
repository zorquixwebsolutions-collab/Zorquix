export type ContactPayload = {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

type SubmitResult = { ok: true } | { ok: false; error: string }

function getEndpoint() {
  // Default hits local/proxied backend route
  return import.meta.env.VITE_CONTACT_ENDPOINT?.toString().trim() || '/api/contact'
}

export async function submitContact(payload: ContactPayload): Promise<SubmitResult> {
  try {
    const endpoint = getEndpoint()

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      return { ok: false, error: text || `Request failed (${res.status})` }
    }

    return { ok: true }
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Unknown error'
    return { ok: false, error: msg }
  }
}

