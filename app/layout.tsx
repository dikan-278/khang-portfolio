import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./scrollcraft.css";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageProvider";
import LocaleSync from "@/components/LocaleSync";

// Two families: Archivo carries display and prose, JetBrains Mono carries
// labels and data. Both ship Vietnamese glyphs.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext", "vietnamese"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "latin-ext", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Khang Tran · AI-Native Business Analyst & Product Owner",
  description:
    "Business Analyst and Project Manager with 4+ years of full-cycle delivery across CRM, ERP, HRM, LMS and AI platforms, working with an AI agent team orchestrated by Claude Code.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        {/* The engine reveals flow content on entry. Without scripts there is
            no engine, so show everything settled instead of hidden. */}
        <noscript>
          <style>{`[data-sc-in],[data-sc-stagger]>*,[data-sc-cue]{opacity:1!important;transform:none!important}[data-sc-reveal]{clip-path:none!important}`}</style>
        </noscript>
        <LanguageProvider>
          <LocaleSync />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
