'use client'

import { usePathname } from 'next/navigation'
import { Footer } from './Footer'
import { Topbar } from './Topbar'
import { WhatsAppButton } from './WhatsAppButton'

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAuthPage = pathname.startsWith('/auth/')

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {!isAuthPage && <Topbar />}
      <main className="flex-1">{children}</main>
      {!isAuthPage && <Footer />}
      {!isAuthPage && <WhatsAppButton />}
    </div>
  )
}
