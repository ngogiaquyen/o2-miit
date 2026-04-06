import { Geist, Geist_Mono, Outfit } from "next/font/google"
import type { Metadata } from "next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const fontGeist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
})

const fontSans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "O2 MiiT - Fashion One | Thời trang trẻ em Beige",
  description: "Trưng bày sản phẩm thời trang trẻ em tông màu Beige sang trọng, tinh tế. Hướng dẫn mua hàng qua các sàn thương mại điện tử uy tín.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={cn("antialiased", fontSans.variable, fontGeist.variable, "font-sans", fontMono.variable)}
    >
      <body className="min-h-screen flex flex-col text-foreground">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
