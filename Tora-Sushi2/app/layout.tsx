import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TORA — Sushi & Café',
  description: 'Thoughtful sushi, fresh flavours, and your favourite café moments. Discover the TORA menu and order on WhatsApp.',
  generator: 'Next.js',
  openGraph: {
    title: 'TORA — Sushi & Café',
    description: 'Thoughtful sushi, fresh flavours, and your favourite café moments.',
    type: 'website',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/images/sushi-mark.png',
    shortcut: '/images/sushi-mark.png',
    apple: '/images/sushi-mark.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#071b18',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
