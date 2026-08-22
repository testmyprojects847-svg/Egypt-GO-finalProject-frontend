'use client'

import { MessageCircle } from 'lucide-react'

// Replace this fallback with the team's verified international WhatsApp number when available.
const whatsappUrl = 'https://wa.me/20212345678'

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 end-5 z-40 grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  )
}
