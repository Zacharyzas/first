import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "FitFlip — AI Clothing Resale Assistant",
  description:
    "Snap a photo, get instant resale value estimates, marketplace suggestions, and auto-generated listings powered by AI.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-gray-50 font-sans antialiased">
        <Header />
        <main className="max-w-lg mx-auto px-4 py-6 pb-24">{children}</main>
      </body>
    </html>
  );
}
