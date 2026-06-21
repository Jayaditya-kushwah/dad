import type { Metadata, Viewport } from 'next'
import './globals.css'
import { BookProvider } from '@/providers/BookProvider'
import { AudioProvider } from '@/providers/AudioProvider'
import { LenisProvider } from '@/providers/LenisProvider'

export const metadata: Metadata = {
  title: 'Memory Book — Our Story',
  description:
    'An interactive 3D memory book — a collection of moments, letters, milestones, and photographs that tell our story.',
  keywords: ['memory book', 'photo album', 'love story', 'memories'],
  authors: [{ name: 'Memory Book' }],
  openGraph: {
    title: 'Memory Book — Our Story',
    description: 'A cinematic, interactive memory book.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="h-full bg-[#0D0B08] text-[#F7F0E3] overflow-hidden">
        <BookProvider>
          <AudioProvider>
            <LenisProvider>
              {children}
            </LenisProvider>
          </AudioProvider>
        </BookProvider>
      </body>
    </html>
  )
}
