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
  title: "Sougata Bhunia | Frontend Software Engineer",
  description:
    "Portfolio of Sougata Bhunia, a Frontend Software Engineer specializing in React, Next.js, TypeScript, and modern web experiences.",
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
