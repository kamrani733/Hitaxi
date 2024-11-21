'use client';
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
  useEffect,
} from 'react';
import { ITelegramUser, User } from '../common/types';
import {
  loginUserByEmail,
  loginUserByTelegram,
  loginUserByGoogle,
  logoutUser,
  registerUserByEmail,
  getUser,
  resetPassword,
  setupProfileUpdate,
} from '../services/auth';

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
  registerByEmail: (
    email: string,
    password: string,
    rememberMe: boolean,
    isDriver: boolean
  ) => Promise<void>;
   logout: () => Promise<void>;
   isAuthenticated: () => boolean;
  requestPasswordReset: (
    newPassword: string,
    rememberMe: boolean
  ) => Promise<User>;
  isAuthenticated: () => boolean;

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>();

  const loginByEmail = useCallback(
    (email: string, password: string, rememberMe: boolean) =>
      loginUserByEmail(email, password, rememberMe).then((user) => {
        setUser(user);
        console.log('user', user);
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

  const logout = useCallback(
    () =>
      logoutUser().then(() => {
        setUser(null);
      }),
    []
  );

  const isAuthenticated = useCallback(() => {
    return user !== null;
  }, [user]);

  // AuthProvider.tsx
  const requestPasswordReset = useCallback(
    async (newPassword: string, rememberMe: boolean) => {
      try {
        const response = await resetPassword(newPassword); // Call API to reset password
        setUser(response); // Optionally, update the user in context after successful reset
      } catch (error) {
        console.error('Password reset failed', error);
      }
    },
    [user]
  );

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
        setupProfile,
        requestPasswordReset,
        isAuthenticated,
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
