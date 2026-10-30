
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Box, Container } from "@chakra-ui/react";
import Footer from "./TheFooter/Footer";
import { Provider } from "@/components/ui/provider";
import ReactQueryClientProvider from '@/app/QueryClientProvider'
import SessionProvider from '@/app/auth/AuthProvider'

import Header from "./TheHeader/Header";
import { Toaster } from "react-hot-toast";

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
                <Container minHeight={'100vh'} display={'flex'} flexDirection={'column'}>
                  <Header />
                  <Box flexGrow={1}>
                    {children}
                  </Box>
                  <Footer />
                </Container>
              </Provider>
            </ReactQueryClientProvider>
          </SessionProvider>

         
        </body>
    </html>
  );
}
