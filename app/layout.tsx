import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ôn Tập Phép Nhân",
  description: "Ứng dụng ôn tập phép nhân cho học sinh lớp 4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
