import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/header";
import Footer from "@/components/footer";
import PageNavigation from "@/components/page-navigation";

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Irene Mercadal",
  description: "Film Director and Cinematographer",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-black min-h-screen`}>
        <Header />
        <PageNavigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
