import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SponsorMatch - Connect Sponsors with Opportunities',
  description: 'AI-powered platform connecting companies with sponsors',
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
