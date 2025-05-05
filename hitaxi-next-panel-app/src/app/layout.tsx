import type { Metadata } from "next";
import TanstackQueryProvider from "@/components/partials/providers/tanstack-query-provider";
import "./globals.css";
import { Toaster } from "sonner";
import { Lato } from "next/font/google";
import ProtectedRoutes from "@/components/partials/providers/protected-route";

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "HiTaxi Admin Panel Next Application",
  icons: { icon: "/favicon.png" },
};

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={lato.className}>
        <TanstackQueryProvider>
          <ProtectedRoutes>{children}</ProtectedRoutes>
        </TanstackQueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
