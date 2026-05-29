import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_RESTAURANT_NAME ?? 'Luna – Street Food Viet',
  description: 'Partagez votre expérience avec nous. Luna est née d\'une envie simple : te faire découvrir la street food vietnamienne comme on l\'aime : généreuse, rapide, et pleine de goût.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="https://luna-restaurant.fr/wp-content/uploads/2026/01/cropped-Logo-luna-32x32.png" sizes="32x32"></link>
        <link rel="icon" href="https://luna-restaurant.fr/wp-content/uploads/2026/01/cropped-Logo-luna-192x192.png" sizes="192x192"></link>
        <link rel="apple-touch-icon" href="https://luna-restaurant.fr/wp-content/uploads/2026/01/cropped-Logo-luna-180x180.png"></link>
      </head>
      <body className="min-h-screen bg-stone-50 flex items-center justify-center p-4">
        {children}
      </body>
    </html>
  )
}
