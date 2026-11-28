import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krishna Prasanth S | Creative Technologist & 3D Artist",
  description:
    "Portfolio of Krishna Prasanth S — Creative Technologist, Technical Artist, 3D Artist, Environment Artist, Game Developer & Project Coordinator from Thiruvananthapuram, Kerala.",
  keywords: [
    "Krishna Prasanth S",
    "3D Artist",
    "Technical Artist",
    "Blender",
    "Unity",
    "Game Developer",
    "AR Foundation",
    "Creative Technologist",
    "Environment Artist",
    "Portfolio",
  ],
  openGraph: {
    title: "Krishna Prasanth S | Creative Technologist & 3D Artist",
    description:
      "I love turning ideas into experiences — combining art, technology, creativity, and people.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#0a0a0a] text-white">{children}</body>
    </html>
  );
}
