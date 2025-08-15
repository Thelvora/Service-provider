import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import SchemaMarkup from "@/components/SchemaMarkup";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Electrical Services in Nigeria | Solar, Installation, Maintenance",
  description: "Professional electrical services, solar panel installation, and maintenance in Lagos, Nigeria. Your trusted partner for all electrical needs.",
  keywords: "electrical services nigeria, electrician lagos, solar panel installation nigeria, electrical maintenance, electrical materials nigeria",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <SchemaMarkup />
      </head>
      <body className={inter.className}>
        {children}
        <WhatsAppIcon />
      </body>
    </html>
  );
}
