import type { Metadata } from 'next';
import { Inter, Urbanist } from 'next/font/google';
import StoreProvider from './components/providers/store-provider';
import './globals.css';
import TanstackQueryProvider from './components/providers/tanstack-query-provider';
import { MapProvider } from '@/app/components/providers/MapProvider.client';
import { Toaster } from 'react-hot-toast';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { config } from '@fortawesome/fontawesome-svg-core';
import ThemeScript from './components/providers/theme-script';
import { TelegramProvider } from './components/providers/TelegramProvider';
import { AuthProvider } from './components/providers/AuthProvider';
import { GoogleOAuthProvider } from '@react-oauth/google';
import ServiceWorkerScript from './components/providers/serviceworker-script';
import ProtectedRoute from './components/providers/ProtectedRoute';
import HeartBeatScript from './components/providers/HeartBeatScript';
import { HeroUIProvider } from '@heroui/system';
import I18nProvider from '@/app/components/providers/i18n-provider';
import EmailBannerWrapper from './components/email/email-wrapper';
import { Providers } from './providers';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'HiTaxi',
  description: 'Your friendly and reliable daily taxi service for seamless, safe, and affordable rides.',
  icons: { icon: '/img/favicon.png' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const className = `${urbanist.className}`;
  const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';
  config.autoAddCss = false;

  return (
    <html lang="en">
      <body>
        <Providers>
          <StoreProvider>
            <body className={className}>
              <TelegramProvider>
                <AuthProvider>
                  <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                    <ThemeScript />
                    <div className="max-w-screen-sm flex-grow flex flex-col w-full">
                      {/* <ProtectedRoute> */}
                      <TanstackQueryProvider>
                        <MapProvider>
                          <ServiceWorkerScript />
                          <HeartBeatScript />
                          <Toaster
                            toastOptions={{
                              duration: 4000,
                            }}
                          />
                          <HeroUIProvider>
                            <EmailBannerWrapper />

                            <I18nProvider>{children}</I18nProvider>
                          </HeroUIProvider>
                        </MapProvider>
                      </TanstackQueryProvider>
                      {/* </ProtectedRoute> */}
                    </div>
                  </GoogleOAuthProvider>
                </AuthProvider>
              </TelegramProvider>
            </body>
          </StoreProvider>
        </Providers>
      </body>
    </html>
  );
}
