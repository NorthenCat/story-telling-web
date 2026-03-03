import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chapter Studio — Cerita yang Menggerakkan",
  description:
    "Kami membantu brand menemukan narasi yang membuat orang berhenti scrolling, mulai memahami, dan akhirnya bertindak.",
  keywords: [
    "storytelling",
    "brand narrative",
    "creative studio",
    "conversion website",
    "digital storytelling",
  ],
  openGraph: {
    title: "Chapter Studio",
    description:
      "Cerita yang tepat tidak perlu berteriak untuk didengar.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        {/* Ambient background orbs */}
        <div className="ambient" aria-hidden="true">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>
        {children}
      </body>
    </html>
  );
}
