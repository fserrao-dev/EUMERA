import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MERA Talento & Desarrollo',
  description: 'Plataforma de gestión de T&D — MERA Solutions',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
