'use client'

import Link from 'next/link'
import { Globe2, Mail, MapPin, Phone, Send, Smartphone } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { SUPPORT_EMAIL, SUPPORT_PHONE } from '@/lib/constants'
import { mainNav, routes } from '@/lib/routes'
import type { MessageKey } from '@/providers/LanguageProvider'

const whatsappDigits = SUPPORT_PHONE.replace(/\D/g, '')
const telegramUrl = '#'

export function Footer() {
  const { t, dir } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer dir={dir} className="border-t border-border bg-ink px-4 py-12 text-ink-foreground lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Link href={routes.home} className="flex items-center gap-3" aria-label={t('appName')}>
            <span className="grid size-11 place-items-center rounded-xl bg-gold text-gold-foreground"><Smartphone aria-hidden="true" /></span>
            <span className="text-lg font-bold">{t('appName')}</span>
          </Link>
          <p className="max-w-xs text-sm leading-6 text-ink-muted">{t('handpickedDesc')}</p>
          <div className="flex gap-2">
            <SocialLink href={routes.home} label="Website"><Globe2 /></SocialLink>
            <SocialLink href={`https://wa.me/${whatsappDigits}`} label="WhatsApp" highlight><Phone /></SocialLink>
            <SocialLink href={telegramUrl} label="Telegram"><Send /></SocialLink>
          </div>
        </div>

        <nav className="flex flex-col gap-3" aria-label="Quick links">
          <h2 className="text-sm font-bold">Quick Links</h2>
          <div className="flex flex-col items-start gap-2 text-sm text-ink-muted">
            {mainNav.map((item) => <Link key={item.href} href={item.href} className="transition-colors hover:text-ink-foreground">{t(item.key as MessageKey)}</Link>)}
            <Link href={routes.contact} className="transition-colors hover:text-ink-foreground">{t('contact')}</Link>
          </div>
        </nav>

        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-bold">Get in Touch</h2>
          <div className="flex flex-col gap-3 text-sm text-ink-muted">
            <a href={`mailto:${SUPPORT_EMAIL}`} className="flex items-center gap-2 hover:text-ink-foreground"><Mail className="size-4" />{SUPPORT_EMAIL}</a>
            <a href={`tel:${whatsappDigits}`} className="flex items-center gap-2 hover:text-ink-foreground"><Phone className="size-4" />{SUPPORT_PHONE}</a>
            <span className="flex items-center gap-2"><MapPin className="size-4" />Cairo, Egypt</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-ink-foreground/10 pt-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {t('appName')} — All rights reserved.</p>
        <div className="flex gap-4"><Link href={routes.about} className="hover:text-ink-foreground">{t('about')}</Link><Link href={routes.contact} className="hover:text-ink-foreground">{t('contact')}</Link></div>
      </div>
    </footer>
  )
}

function SocialLink({ href, label, highlight, children }: { href: string; label: string; highlight?: boolean; children: React.ReactNode }) {
  return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer noopener' : undefined} aria-label={label} className={`grid size-9 place-items-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-gold-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${highlight ? 'hover:border-[#25D366] hover:bg-[#25D366] hover:text-ink-foreground focus-visible:outline-[#25D366]' : ''}`}>{children}</a>
}
