import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { AppProviders } from '@/providers/AppProviders'
import { AppChrome } from '@/components/layout/AppChrome'

export const metadata: Metadata = {
  title: 'Travel Expedation — Discover Egypt',
  description: 'Book unforgettable tours, hotels, guides and experiences across Egypt with Travel Expedation.',
  icons: {
    icon: [
      { url: '/icons/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icons/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icons/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/icons/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        <AppProviders>
          <AppChrome>{children}</AppChrome>
        </AppProviders>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
