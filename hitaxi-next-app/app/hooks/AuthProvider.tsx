'use client';
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
  useEffect,
} from 'react';

import {
  loginUserByEmail,
  loginUserByTelegram,
  loginUserByGoogle,
  logoutUser,
  registerUserByEmail,
  getUser,
  resetPassword,
  setupProfileUpdate,
} from '@/app/core/services/auth';

// types:
import { ITelegramUser } from '../core/types/telegram-user.type';
import { User } from '../core/types/user.type';

export interface AuthContextType {
  user: User | null | undefined;
  loginByEmail: (
    email: string,
    password: string,
    rememberMe: boolean
  ) => Promise<void>;
  loginByTelegram: (user: ITelegramUser, hash: string) => Promise<void>;
  loginByGoogle: (accessToken: string) => Promise<void>;
  setupProfile: (
    fullName: string,
    lastName: string,
    dateOfBirth: string,
    email: string,
    phoneNumber: string,
    gender: string
  ) => Promise<void>;
  requestPasswordReset: (
    newPassword: string,
    rememberMe: boolean
  ) => Promise<void>;
  registerByEmail: (
    email: string,
    password: string,
    rememberMe: boolean,
    isDriver: boolean
  ) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>();

  const setupProfile = useCallback(
    (
      firstName: string,
      lastName: string,
      dateOfBirth: string,
      email: string,
      phoneNumber: string,
      gender: string
    ) =>
      setupProfileUpdate(
        // Use the correct function name here
        firstName,
        lastName,
        dateOfBirth,
        email,
        phoneNumber,
        gender
      ).then((user) => {
        setUser(user);
      }),
    []
  );

  // AuthProvider.tsx
  const requestPasswordReset = useCallback(
    async (newPassword: string, rememberMe: boolean) => {
      try {
        await resetPassword(newPassword, rememberMe); // Call API to reset password
      } catch (error) {
        console.error('Password reset failed', error);
      }
    },
    []
  );

  const loginByEmail = useCallback(
    (email: string, password: string, rememberMe: boolean) =>
      loginUserByEmail(email, password, rememberMe).then((user) => {
        setUser(user);
      }),
    []
  );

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

  const logout = useCallback(
    () =>
      logoutUser().then(() => {
        setUser(null);
      }),
    []
  );

  const isAuthenticated = useCallback(() => {
    if (user) return true;
    console.log(user);
    return false;
  }, [user]);

  const registerByEmail = useCallback(
    (
      email: string,
      password: string,
      rememberMe: boolean,
      isDriver: boolean = false
    ) =>
      registerUserByEmail(email, password, rememberMe, isDriver).then(
        (user) => {
          setUser(user);
        }
      ),
    []
  );

  useEffect(() => {
    const user = getUser();
    if (user) {
      setUser(user);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loginByEmail,
        loginByTelegram,
        loginByGoogle,
        logout,
        registerByEmail,
        isAuthenticated,
        setupProfile,
        requestPasswordReset,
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
