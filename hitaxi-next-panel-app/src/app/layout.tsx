import type { Metadata } from "next";
import TanstackQueryProvider from "@/components/partials/providers/tanstack-query-provider";
import "./globals.css";
import { Toaster } from "sonner";
import { Lato } from "next/font/google";
import ProtectedRoutes from "@/components/partials/providers/protected-route";
import { ThemeProvider } from "@/components/partials/providers/theme";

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
    <html lang="en" suppressHydrationWarning>
      <body className={lato.className}>
        <TanstackQueryProvider>
          <ProtectedRoutes>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              {children}
            </ThemeProvider>
          </ProtectedRoutes>
        </TanstackQueryProvider>
        <Toaster />
      </body>
    </html>
  );
}
