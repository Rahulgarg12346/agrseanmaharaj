import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Maharaja Agrasen | Agrawal Samaj Heritage",
  description:
    "Dedicated to preserving the legacy of Maharaja Agrasen and celebrating the rich heritage of the Agrawal community, its traditions, leaders, and contributions to society.",
  generator: "v0.app",
  keywords: "Maharaja Agrasen, Agrawal Samaj, Agrawal community, Indian heritage, 18 gotras, Agrawal traditions",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
