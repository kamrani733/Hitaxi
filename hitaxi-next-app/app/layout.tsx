import type { Metadata } from 'next';
import { NextUIProvider } from '@nextui-org/react';
import { Inter } from 'next/font/google';
import StoreProvider from './StoreProvider';
import './globals.css';

import { MapProvider } from '@/app/contex/MapProvider.client';

import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import ThemeScript from './components/ThemeScript';
import { TelegramProvider } from './hooks/TelegramProvider';
import { AuthProvider } from './hooks/AuthProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HiTaxi',
  description:
    'Your friendly and reliable daily taxi service for seamless, safe, and affordable rides.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const className = `${inter.className}`;
  config.autoAddCss = false;

  return (
    <html lang="en">
      <StoreProvider>
        <TelegramProvider>
            <AuthProvider>
              <body className={className}>
                <MapProvider>
                  {/* Wrap the children with Redux Provider */}
                  <ThemeScript />
                  <div className="max-w-screen-sm flex-grow flex flex-col w-full">
                    <NextUIProvider>{children}</NextUIProvider>
                  </div>
                </MapProvider>
              </body>
          </AuthProvider>
        </TelegramProvider>
      </StoreProvider>
    </html>
  );
}
