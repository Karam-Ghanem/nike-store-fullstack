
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

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Nike Store ",
  description: "Simulation to Nike Store ",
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
              </Provider>
            </ReactQueryClientProvider>
          </SessionProvider>
        </body>
    </html>
  );
}
