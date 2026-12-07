import type { Metadata, Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#080B12',
}

export const metadata: Metadata = {
  title: 'Susanta Gorai | Data Engineer',
  description: 'Data Engineer, MERN Stack Developer, and Java Programmer building scalable data solutions and digital products.',
  keywords: ['Susanta Gorai', 'Data Engineer', 'Python', 'SQL', 'Azure', 'MERN Stack', 'Java'],
  openGraph: {
    title: 'Susanta Gorai | Data Engineer',
    description: 'Engineering Data. Building Digital Experiences.',
    type: 'website',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
