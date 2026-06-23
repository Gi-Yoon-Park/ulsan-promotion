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
  title: "울산 | Ulsan - 산업과 자연이 공존하는 동쪽의 빛",
  description: "대한민국 최대의 산업도시이자 아름다운 자연을 품은 울산광역시. 태화강 국가정원, 대왕암공원, 반구대 암각화와 함께하는 울산의 매력을 경험하세요.",
  keywords: [
    "울산",
    "Ulsan",
    "태화강",
    "대왕암공원",
    "반구대암각화",
    "울산관광",
    "현대자동차",
    "조선산업",
    "울산여행",
    "울산광역시",
  ],
  authors: [{ name: "울산광역시" }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://ulsan-city.vercel.app",
    title: "울산 - 산업과 자연이 공존하는 동쪽의 빛",
    description: "대한민국 최대의 산업도시이자 아름다운 자연을 품은 울산. 태화강, 대왕암공원, 그리고 찬란한 문화유산을 만나보세요.",
    siteName: "울산 ULSAN",
  },
  twitter: {
    card: "summary_large_image",
    title: "울산 ULSAN",
    description: "산업과 자연이 공존하는 동쪽의 빛",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white">{children}</body>
    </html>
  );
}
