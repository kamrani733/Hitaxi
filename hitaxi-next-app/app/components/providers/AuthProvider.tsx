'use client';
import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { ITelegramUser } from '../../core/types/telegram-user.type';
import { loginUserByTelegram, loginUserByGoogle } from '../../core/services/auth';
import { User } from '../../core/types/user.type';

export interface AuthContextType {
  user: User | null | undefined;
  loginByTelegram: (user: ITelegramUser, hash: string) => Promise<void>;
  loginByGoogle: (accessToken: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>();

  const loginByTelegram = useCallback(
    (user: ITelegramUser, hash: string) =>
      loginUserByTelegram(user, hash).then((user) => {
        setUser(user);
      }),
    []
  );

  const loginByGoogle = useCallback(
    (accessToken: string) =>
      loginUserByGoogle(accessToken).then((user) => {
        setUser(user);
      }),
    []
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loginByTelegram,
        loginByGoogle,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
