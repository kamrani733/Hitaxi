// File: app/layout.tsx
import type { Metadata } from 'next';
import { NextUIProvider } from '@nextui-org/react';
import { Inter } from 'next/font/google';
import './globals.css';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import ThemeScript from './components/ThemeScript';

config.autoAddCss = false;

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HiTaxi',
  description:
    'Your friendly and reliable daily taxi service for seamless, safe, and affordable rides.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeScript />
        <div className="max-w-screen-sm flex-grow flex flex-col w-full">
          <NextUIProvider>{children}</NextUIProvider>
        </div>
      </body>
    </html>
  );
}
