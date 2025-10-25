import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SVG art maker - Transform Ideas into Art",
  description:
    "Create stunning AI-generated images with advanced style controls, color themes, and reference image support. Powered by Replicate AI.",
  keywords: ["AI", "svg image generation", "svg art", "creativity", "replicate", "digital art", "AI studio","SVG art maker"],
  authors: [{ name: "SVG art maker" }],
  openGraph: {
    title: "SVG art maker",
    description: "Transform your ideas into stunning visuals with AI",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
