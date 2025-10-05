import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

export const metadata: Metadata = {
  title: "단 하루! 딱 하나의 기능으로! 삼 만원! — 바이브코딩 MVP 갤러리",
  description: "하루 만에 만든 단일 기능 MVP를 올리고, 3만원 수익 아이디어를 벤치마킹하세요.",
  openGraph: {
    title: "단 하루! 딱 하나의 기능으로! 삼 만원!",
    description: "하루 만에 만든 단일 기능 MVP를 올리고, 3만원 수익 아이디어를 벤치마킹하세요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark">
      <body className="antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
