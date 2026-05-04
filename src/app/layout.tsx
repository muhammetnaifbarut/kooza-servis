import './globals.css'
import { PWAInstallBanner } from '@/components/PWAInstallBanner'

export const metadata = {
  title: 'kooza Servis — Restoran & Kafe POS Sistemi',
  description: 'Restoran, kafe, bar, fast food için adisyon, masa, mutfak ekranı, kurye entegrasyonu, e-Fatura, sadakat — hepsi tek panelde.',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent' as const,
    title: 'kooza Servis',
  },
}

export const viewport = {
  themeColor: '#714B67',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        {children}
        <PWAInstallBanner productName="kooza Servis" productEmoji="🍽️" />
      </body>
    </html>
  )
}
// cache buster 1777810630
