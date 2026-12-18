
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Box } from "@chakra-ui/react";
import Footer from "./TheFooter/Footer";
import { Provider } from "@/components/ui/provider";
import ReactQueryClientProvider from '@/app/QueryClientProvider'
import SessionProvider from '@/app/auth/AuthProvider'

import Header from "./TheHeader/Header";


import { Toaster } from "react-hot-toast";
import PublicContainer from "./puplicComponents/PublicContainer";
import AiShoppingAssistant from "./puplicComponents/ai/AiShoppingAssistant/AiShoppingAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: {
    default: "Nike Store | Full-Stack E-Commerce Platform",
    template: "%s | Nike Store",
  },
  description:
    "A modern full-stack e-commerce web application built with Next.js, TypeScript, Prisma, MySQL, NextAuth, and Chakra UI, featuring an interactive Admin Dashboard.",
  keywords: [
    "Nike Store",
    "E-Commerce",
    "Next.js",
    "TypeScript",
    "Prisma",
    "MySQL",
    "Full-Stack Portfolio",
  ],
  authors: [{ name: "Karam Ghanem" }],
  openGraph: {
    title: "Nike Store | Full-Stack E-Commerce Platform",
    description:
      "Explore athletic footwear & apparel with role-based Admin Dashboard, authentication, and seamless shopping experience.",
    type: "website",
    locale: "en_US",
    siteName: "Nike Store",
    images: ["/public/LandingPage/landingPagShoese.png"], 
  },
  twitter: {
    card: "summary_large_image",
    title: "Nike Store | Full-Stack E-Commerce Platform",
    description:
      "Full-stack e-commerce platform built with Next.js, Prisma, MySQL, and NextAuth.",
    images: ["/public/LandingPage/landingPagShoese.png"], 
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {


    return (
    <html
      lang="en"
        suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
          <Toaster position="bottom-right"
            reverseOrder={false} /> 
          <SessionProvider>
            <ReactQueryClientProvider>
              <Provider>
                  <PublicContainer>
                    <Header />

                    <Box flexGrow={1}>
                      {children}
                    </Box>
                    <Footer />
                  </PublicContainer>
                <AiShoppingAssistant />
              </Provider>
            </ReactQueryClientProvider>
          </SessionProvider>
        </body>
    </html>
  );
}
