import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'My Next.js App',
  description: 'Running on port 8092 in Docker',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="text-center py-4 border-t mt-8">
          <p className="text-sm text-gray-600">
            © 2024 My Next.js App | Running in Docker on port 8092 _________
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Service name: nextjs-app | Container port: 3000 | Host port: 8092
          </p>
        </footer>
      </body>
    </html>
  )
}