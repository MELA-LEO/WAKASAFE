import type { Metadata, Viewport } from 'next'
import { Poppins, Roboto } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import '@/lib/animations.css'
import { LanguageProvider } from '@/lib/context'
import { LayoutWrapper } from '@/components/layout-wrapper'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-roboto',
})

export const metadata: Metadata = {
  title: 'WAKASAFE - Know Before You Waka',
  description: 'Stay safe on Southeast Nigerian roads with real-time incident reports, route advice, and emergency assistance',
  generator: 'v0.app',
  keywords: ['safety', 'roads', 'Nigeria', 'incident reporting', 'emergency'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#28A745',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${roboto.variable} font-sans antialiased`}
        style={{
          '--font-poppins': poppins.style.fontFamily,
          '--font-roboto': roboto.style.fontFamily,
        } as React.CSSProperties}
      >
        <LanguageProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  )
}
