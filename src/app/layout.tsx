import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Providers from "@/app/providers";
import "./globals.css";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import TargetCursor from "@/components/TargetCursor";


const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sougata Bhunia | Full-Stack Software Engineer",
  description: "Portfolio of Sougata Bhunia, a bilingual (English & Japanese) Full-Stack Developer specializing in React, Next.js, TypeScript, and scalable web architecture.",
  keywords: [
    "Sougata Bhunia",
    "Full-Stack Engineer",
    "Frontend Developer",
    "React Developer",
    "Next.js Portfolio",
    "TypeScript",
    "Bilingual Software Engineer",
    "Japanese speaking developer",
    "Web Development"
  ],
  authors: [{ name: "Sougata Bhunia" }],
  creator: "Sougata Bhunia",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio-gold-eight-v0eo1t96vz.vercel.app/",
    title: "Sougata Bhunia | Full-Stack Software Engineer",
    description: "Bilingual Full-Stack Developer specializing in React, Next.js, and TypeScript. View my projects and engineering experience.",
    siteName: "Sougata Bhunia Portfolio",
    images: [
      {
        url: "/seoBanner.png",
        width: 1200,
        height: 630,
        alt: "Sougata Bhunia - Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sougata Bhunia | Full-Stack Software Engineer",
    description: "Bilingual Full-Stack Developer specializing in React, Next.js, and TypeScript.",
    images: ["/seoBanner"],
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const messages = await getMessages();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`min-h-full flex flex-col`}
        style={{fontFamily: "system-ui"}}
      >
        <TargetCursor
          spinDuration={2}
          hideDefaultCursor
          parallaxOn
          hoverDuration={0.2}
          size={36}
          cornerSize={12}  
          thickness={3}
          padding={6}
          dotSize={4}
          cursorColor="#ffffff"
          cursorColorOnTarget="#ffffff"
          blendMode="difference"
          matchRadius
          showLabel = {true}
          clickEffect = {true}
        />

        <Providers>
          <NextIntlClientProvider messages={messages}>
              {children}
          </NextIntlClientProvider>
        </Providers>
      </body>
    </html>
  );
}
