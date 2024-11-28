import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import StoreProvider from '../components/common/providers/StoreProvider';
import './globals.css';

import { MapProvider } from '@/app/hooks/MapProvider.client';

import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import ThemeScript from '../components/common/theme-script';
import { TelegramProvider } from '../hooks/TelegramProvider';
import { AuthProvider } from '../hooks/AuthProvider';
import { GoogleOAuthProvider } from '@react-oauth/google';
import ProtectedRoute from '../hooks/ProtectedRoute';
import TanstackQueryProvider from '../components/common/providers/TanstackQueryProvider';
import initTranslations from '../i18n';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HiTaxi',
  description:
    'Your friendly and reliable daily taxi service for seamless, safe, and affordable rides.',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const className = `${inter.className}`;
  const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

  config.autoAddCss = false;

  return (
    <html>
      <StoreProvider>
        <body className={className}>
          <TelegramProvider>
            <AuthProvider>
              <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                <MapProvider>
                  {/* Wrap the children with Redux Provider */}
                  <ThemeScript />
                  <div className="max-w-screen-sm flex-grow flex flex-col w-full">
                    {/* <ProtectedRoute> */}
                    <TanstackQueryProvider>{children}</TanstackQueryProvider>
                    {/* </ProtectedRoute> */}
                  </div>
                </MapProvider>
              </GoogleOAuthProvider>
            </AuthProvider>
          </TelegramProvider>
        </body>
      </StoreProvider>
    </html>
  );
}
