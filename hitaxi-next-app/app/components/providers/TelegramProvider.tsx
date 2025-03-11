'use client';

import Script from 'next/script';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ITelegramUser } from '../../core/types/telegram-user.type';
import { IWebApp } from '../../core/types/wep-app.type';
import { init } from '@telegram-apps/sdk-react';
export interface ITelegramContext {
  webApp?: IWebApp;
  user?: ITelegramUser;
}

export const TelegramContext = createContext<ITelegramContext>({});

export const TelegramProvider = ({ children }: { children: React.ReactNode }) => {
  const [webApp, setWebApp] = useState<IWebApp | null>(null);

  useEffect(() => {
    const app = (window as any).Telegram?.WebApp;
    if (app) {
      app.ready();
      setWebApp(app);
    }
  }, []);

  const value = useMemo(() => {
    return webApp
      ? {
          webApp,
          unsafeData: webApp.initDataUnsafe,
          user: webApp.initDataUnsafe.user,
        }
      : {};
  }, [webApp]);

  if (!value.user || !value.webApp) {
    console.log('telegram is not actived');
  } else {
    // initialize Telegram SDK
    init();
  }

  return (
    <TelegramContext.Provider value={value}>
      <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      {children}
    </TelegramContext.Provider>
  );
};

export const useTelegram = () => useContext(TelegramContext);
