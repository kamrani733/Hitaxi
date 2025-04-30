import type { Metadata } from "next";
import { Toaster } from "@/app/components/ui/sonner";
import TanstackQueryProvider from "./components/tanstack-query-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "HiTaxi Admin Panel Next Application",
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="dark">
        <TanstackQueryProvider>{children}</TanstackQueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
