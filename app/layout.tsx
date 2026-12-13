import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { PwaRegister } from "@/components/pwa-register"
import { I18nProvider } from "@/components/i18n-provider"
import { AuthGate } from "@/components/auth-gate"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

// Mirror next.config.mjs so asset/manifest URLs resolve under GitHub Pages.
const basePath = process.env.NODE_ENV === "production" ? "/hacking-dorks" : ""

export const metadata: Metadata = {
  title: "Hacking Dorks — Security Research Toolkit",
  description:
    "Google Dorks, attack payloads, AI/LLM/MCP security, Passkeys/WebAuthn and in-browser analysis tools for authorized security research.",
  applicationName: "Hacking Dorks",
  keywords: [
    "google dorks",
    "payloads",
    "pentesting",
    "OWASP",
    "LLM security",
    "prompt injection",
    "MCP",
    "WebAuthn",
    "security research",
  ],
  manifest: `${basePath}/manifest.webmanifest`,
  icons: {
    icon: [{ url: `${basePath}/icon.svg`, type: "image/svg+xml" }],
    apple: [{ url: `${basePath}/icon.svg` }],
  },
  openGraph: {
    title: "Hacking Dorks — Security Research Toolkit",
    description:
      "Google Dorks, payloads, AI/LLM/MCP security and analysis tools. For authorized security research only.",
    type: "website",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#0b1020",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <I18nProvider>
          <AuthGate />
          {children}
        </I18nProvider>
        <PwaRegister />
      </body>
    </html>
  )
}
