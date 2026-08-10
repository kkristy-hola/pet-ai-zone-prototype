import type { Metadata } from "next";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

export const metadata: Metadata = {
  title: "宠物专区 AI产品原型",
  description: "基于现有宠物专区页面与AI产品方案整合的H5原型",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body><AppProviders>{children}</AppProviders></body>
    </html>
  );
}
