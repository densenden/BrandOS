import type { Metadata } from 'next'
import { Inter, Major_Mono_Display } from 'next/font/google'
import './globals.css'
import { APP_NAME } from '@/lib/config'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const majorMono = Major_Mono_Display({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-major-mono',
})

export const metadata: Metadata = {
  title: `${APP_NAME} - Förderung trifft Innovation`,
  description: 'Wir verbinden Förderberatung mit digitaler Umsetzungskraft. Von der ersten Idee bis zur förderfähigen Lösung – klar, effizient und zukunftssicher.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`${inter.variable} ${majorMono.variable}`}>
      <head>
        {/* Material Icons Outlined (thin style) */}
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined"
          rel="stylesheet"
        />
      </head>
      <body className="bg-base-dark text-primary font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
