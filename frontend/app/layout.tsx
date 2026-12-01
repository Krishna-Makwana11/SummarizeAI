import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { GlobalScenicBackground } from "@/components/layout/global-scenic-background";
import { Navbar } from "@/components/layout/navbar";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SummarAI — Turn Complexity Into Clarity.",
    template: "%s | SummarAI",
  },
  description:
    "Transform lengthy articles, research papers, and documents into meaningful summaries with intelligent NLP and custom PyTorch Transformers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-transparent text-foreground selection:bg-[#0075de]/20 selection:text-[#0075de]">
        <Providers>
          <GlobalScenicBackground />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
