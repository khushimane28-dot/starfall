import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import AppProvider from "@/components/app-provider" // Import the new provider
import "./globals.css"

export const metadata: Metadata = {
  title: "Starfall - Learn Through Adventure",
  description:
    "Interactive space-themed learning games for grades 4-5. Master Math and English through exciting cosmic adventures at Starfall!",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <AppProvider>
          {children}
        </AppProvider>
        <Analytics />
      </body>
    </html>
  )
}
