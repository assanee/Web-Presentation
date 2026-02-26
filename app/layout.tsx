import type { Metadata } from "next";
import { Outfit, Noto_Sans_Thai, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai"],
  variable: "--font-noto-thai",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Humansoft Open API — Presentation",
  description: "ระบบ API แบบครบวงจรสำหรับเชื่อมต่อข้อมูล HR กับระบบภายนอก",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${notoSansThai.variable} ${jetbrainsMono.variable} font-sans bg-bg text-text-primary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
