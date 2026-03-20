import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";
import AudioPlayer from "@/components/AudioPlayer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Website 3: The Pitch",
  description: "Target Audience, Treatment, & Feasibility for Grahita",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-obsidian text-crisp-white`}
      >
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-obsidian">
          {/* Ambient Glowing Orbs */}
          <div
            className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full mix-blend-screen opacity-30 blur-[120px] animate-pulse"
            style={{
              background:
                "radial-gradient(circle, var(--color-sage-green) 0%, transparent 70%)",
              animationDuration: "10s",
            }}
          />
          <div
            className="absolute -bottom-[20%] -right-[10%] w-[80vw] h-[80vw] rounded-full mix-blend-screen opacity-20 blur-[150px] animate-pulse"
            style={{
              background:
                "radial-gradient(circle, var(--color-corporate-blue) 0%, transparent 70%)",
              animationDuration: "15s",
              animationDelay: "3s",
            }}
          />
        </div>
        <SmoothScrolling>{children}</SmoothScrolling>
        <AudioPlayer />
      </body>
    </html>
  );
}
