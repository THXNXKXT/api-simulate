import type { Metadata } from "next";
import { Geist_Mono, Kanit } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const kanit = Kanit({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "thai"],
  variable: "--font-kanit",
});

import Sidebar from "./components/Sidebar";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/lib/LanguageContext";
import ThemeToggle from "./components/ThemeToggle";
import LanguageToggle from "./components/LanguageToggle";

export const metadata: Metadata = {
  title: "API Simulate | Mock your REST APIs easily",
  description: "A professional tool for developers to simulate API responses with custom delays and status codes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${kanit.variable} ${geistMono.variable} font-kanit antialiased selection:bg-primary/30 selection:text-primary bg-background text-foreground transition-colors duration-300`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LanguageProvider>
            <Sidebar />
            <main className="lg:pl-72 min-h-screen transition-all duration-300">
              <header className="fixed top-0 right-0 left-0 lg:left-72 h-16 border-b border-border-glass bg-background/50 backdrop-blur-md z-[51] flex items-center justify-end px-4 lg:px-8 gap-2 lg:gap-4">
                <LanguageToggle />
                <ThemeToggle />
              </header>
              <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-24 pb-10">
                {children}
              </div>
            </main>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}


