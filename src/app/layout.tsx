import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kyrgyzstan — Interactive Topographic Map",
  description:
    "Explore the seven administrative regions and mountainous terrain of Kyrgyzstan.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F7F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#F8F7F2] font-sans text-[#262D28] antialiased">
        {children}
      </body>
    </html>
  );
}
