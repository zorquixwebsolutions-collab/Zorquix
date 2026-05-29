import { MessageCircle } from 'lucide-react'

const WHATSAPP_NUMBER = '7093009989'
const WHATSAPP_TEXT = encodeURIComponent(
  'Hi Zorquix! I’m interested in your services. Please share details.',
)

export function WhatsappFab() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-[70] inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-glow transition hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-navy-950"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
    </a>
  )
}

