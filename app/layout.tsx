

import type { Metadata } from "next";
import Sidebar from "../components/sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "AUTHENTIC | Wear Your Identity",
  description: "Discover the AUTHENTIC collection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Sidebar />
        {children}
      </body>
    </html>
  );
}
