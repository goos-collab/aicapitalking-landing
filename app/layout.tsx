import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Capital King | Making AI & Crypto Accessible to Everyone',
  description: 'Truth over trends. Systems over secrets. Making AI automation and crypto wealth-building accessible to everyone from 10 to 80 years old.',
  keywords: ['AI', 'crypto', 'wealth building', 'automation', 'Moltbot', 'AI agents', 'cryptocurrency'],
  authors: [{ name: 'AI Capital King' }],
  openGraph: {
    title: 'AI Capital King | Making AI & Crypto Accessible to Everyone',
    description: 'Truth over trends. Systems over secrets.',
    type: 'website',
    url: 'https://aicapitalking.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Capital King',
    description: 'Making AI & Crypto Accessible to Everyone',
    creator: '@AICapitalKing',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
