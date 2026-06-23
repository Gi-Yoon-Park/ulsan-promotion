import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UBC Network Specialist | 울산방송 전산/네트워크 관리",
  description: "Network & Server Infrastructure Specialist at UBC Ulsan Broadcasting. Expert in network management, server administration, and IT infrastructure.",
  keywords: [
    "Network Engineer",
    "Server Management",
    "System Administrator",
    "IT Infrastructure",
    "Cisco",
    "Linux",
    "Windows Server",
    "VMware",
    "Network Security",
    "UBC",
    "Ulsan Broadcasting",
  ],
  authors: [{ name: "UBC Network Specialist" }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://ubc-network.vercel.app",
    title: "UBC Network Specialist | Network & Server Infrastructure",
    description: "Expert in network infrastructure, server management, and IT operations at Ulsan Broadcasting Corporation",
    siteName: "UBC Network Specialist",
  },
  twitter: {
    card: "summary_large_image",
    title: "UBC Network Specialist",
    description: "Network & Server Infrastructure Specialist",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a]">{children}</body>
    </html>
  );
}
