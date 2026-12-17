import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri, Geist_Mono } from "next/font/google";
import "./globals.css";
import SwRegister from "@/components/pwa/sw-register";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://amar-dokan-amber.vercel.app"),
  title: "আমার দোকান — দোকানের হিসাব এখন একদম সহজ",
  description:
    "বাংলাদেশের ছোট দোকানের জন্য সহজ হিসাবের সফটওয়্যার — স্টক, বিক্রি (POS), বাকি খাতা, ইনভয়েস আর প্রতিদিনের রিপোর্ট এক জায়গায়। মোবাইল থেকেই চলবে।",
  applicationName: "Amar Dokan",
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: "https://amar-dokan-amber.vercel.app",
    siteName: "আমার দোকান",
    title: "আমার দোকান — দোকানের হিসাব এখন একদম সহজ",
    description:
      "স্টক, বিক্রি, বাকি খাতা আর ইনভয়েস — সব হিসাব এক জায়গায়। বাংলাদেশের ছোট দোকানের জন্য তৈরি।",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "আমার দোকান লোগো" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "আমার দোকান — দোকানের হিসাব এখন একদম সহজ",
    description:
      "স্টক, বিক্রি, বাকি খাতা আর ইনভয়েস — সব হিসাব এক জায়গায়।",
    images: ["/opengraph-image"],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Amar Dokan",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B6350",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${plusJakartaSans.variable} ${hindSiliguri.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <SwRegister />
        {children}
      </body>
    </html>
  );
}
