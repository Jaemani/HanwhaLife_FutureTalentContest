import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Sans, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { getLangFromCookies } from "@/lib/i18n-server";
import { ChatbotWidget } from "@/components/ChatbotWidget";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });
const korean = Noto_Sans_KR({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-korean" });

export const metadata: Metadata = {
  title: "ClaimsOps Gateway",
  description: "Evidence-based claims operations demo"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = getLangFromCookies();
  return (
    <html lang={lang} className={`${display.variable} ${body.variable} ${korean.variable}`}>
      <body className="min-h-screen bg-grid font-sans text-slateink-900">
        {children}
        <ChatbotWidget lang={lang} />
      </body>
    </html>
  );
}
