import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trail Blazed — Coming Soon",
  description:
    "Get early access to Trail Blazed, a pixel-art Oregon Trail platformer coming soon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
