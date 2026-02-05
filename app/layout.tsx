import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'UNICEF UTD Chapter',
    template: '%s | UNICEF UTD Chapter',
  },
  description: 'The University of Texas at Dallas chapter of UNICEF USA. Advocating for children\'s rights through education, fundraising, and community engagement.',
  keywords: ['UNICEF', 'UTD', 'University of Texas at Dallas', 'children', 'advocacy', 'nonprofit'],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'UNICEF UTD Chapter',
    title: 'UNICEF UTD Chapter',
    description: 'The University of Texas at Dallas chapter of UNICEF USA.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
