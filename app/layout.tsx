import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Script from "next/script"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Anderson Map - Find Your Nearest Branch",
  description:
    "Locate Anderson branches across Algeria with our interactive directory. Search by wilaya, get contact information, and find the nearest location to you.",
  keywords: "Anderson, Algeria, branches, locations, directory, wilaya, contact",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-H2BCRC2S8C" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-H2BCRC2S8C');
          `}
        </Script>
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
