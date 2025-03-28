import type { Metadata } from 'next';
import { Inter, Urbanist } from 'next/font/google';
import StoreProvider from './components/providers/store-provider';
import './globals.css';
import TanstackQueryProvider from './components/providers/tanstack-query-provider';
import { MapProvider } from '@/app/components/providers/MapProvider.client';
import { Toaster } from 'react-hot-toast';
import ReduxProvider from './components/providers/redux-provider';

import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import ThemeScript from './components/providers/theme-script';
import { TelegramProvider } from './components/providers/TelegramProvider';
import { AuthProvider } from './components/providers/AuthProvider';
import { GoogleOAuthProvider } from '@react-oauth/google';
import ServiceWorkerScript from './components/providers/serviceworker-script';
/* import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server'; */
import ProtectedRoute from './components/providers/ProtectedRoute';
import HeartBeatScript from './components/providers/HeartBeatScript';
import { HeroUIProvider } from '@heroui/system';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'HiTaxi',
  description: 'Your friendly and reliable daily taxi service for seamless, safe, and affordable rides.',
  icons: { icon: '/img/favicon.png' },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const className = `${urbanist.className}`;
  const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

  /* const locale = await getLocale();
  const messages = await getMessages(); */

  config.autoAddCss = false;

  return (
    <html lang={'en'}>
      <StoreProvider>
        <body className={className}>
          <ReduxProvider>
            <TelegramProvider>
              <AuthProvider>
                <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                  <MapProvider>
                    {/* Wrap the children with Redux Provider */}
                    <ThemeScript />
                    <div className="max-w-screen-sm flex-grow flex flex-col w-full">
                      <ProtectedRoute>
                        <TanstackQueryProvider>
                          <ServiceWorkerScript />
                          <HeartBeatScript />
                          {/* <NextIntlClientProvider messages={messages}> */}
                          <Toaster
                            toastOptions={{
                              duration: 4000,
                            }}
                          />
                          <HeroUIProvider>
                            {children}
                          </HeroUIProvider>

                          {/* </NextIntlClientProvider> */}
                        </TanstackQueryProvider>
                      </ProtectedRoute>
                    </div>
                  </MapProvider>
                </GoogleOAuthProvider>
              </AuthProvider>
            </TelegramProvider>
          </ReduxProvider>
        </body>
      </StoreProvider>
    </html>
  );
}
