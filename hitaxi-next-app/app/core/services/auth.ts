import { ITelegramUser } from '../types/telegram-user.type';
import { User } from '../types/user.type';
import api from './api';

export const LOCAL_STORAGE_USER_KEY = 'user';

export async function registerUserByEmail(
  email: string,
  password: string,
  rememberMe: boolean,
  isDriver: boolean = false
): Promise<User> {
  try {
    const response = await api.post('/auth/register', {
      email,
      password,
      rememberMe,
      isDriver,
    });

    saveUserToLocalStorage(response.data);
    return response.data;
  } catch (error: any) {
    if (error.response && error.response.status === 400) {
      throw new Error('Registering failed');
    }
    // Handle other error cases if necessary
    throw new Error(
      `Register Failed: ${error.message || 'An unknown error occurred'}`
    );
  }
}

export async function loginUserByTelegram(
  user: ITelegramUser,
  hash: string
): Promise<User> {
  try {
    const response = await api.post('/auth/telegram', {
      id: user.id,
      firstName: user.first_name,
      lastName: user.last_name,
      userName: user.username,
      languageCode: user.language_code,
      allowsWriteToPm: user.allows_write_to_pm,
      photoUrl: user.photo_url,
      hash: hash,
    });

    saveUserToLocalStorage(response.data);
    return response.data;
  } catch (error: any) {
    throw new Error('Login Failed');
  }
}

export async function loginUserByGoogle(accessToken: string): Promise<User> {
  try {
    const response = await api.post('/auth/google', {
      accessToken,
    });

    saveUserToLocalStorage(response.data);
    return response.data;
  } catch (error: any) {
    throw new Error('Login Failed');
  }
}

export async function logoutUser(): Promise<void> {
  try {
    await api.post('/auth/logout');

    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
  } catch (error: any) {
    throw new Error('Logout Failed');
  }
}

export async function resetPassword(
  newPassword: string,
  rememberMe: boolean
): Promise<void> {
  try {
    // Assuming the API endpoint is '/auth/reset-password' and you need to pass the new password in the request body
    const response = await api.post(
      '/auth/reset-password',
      { newPassword, rememberMe },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true, // Ensure cookies are sent with the request
      }
    );
    console.log(response.data);
    return;
  } catch (error: any) {
    throw new Error('Password reset failed: ' + error.message);
  }
}

export async function loginUserByEmail(
  email: string,
  password: string,
  rememberMe: boolean
): Promise<User> {
  try {
    const response = await api.post(
      '/auth/login',
      {
        email,
        password,
        rememberMe,
      },
      {
        withCredentials: true, // Ensure cookies are sent with the request
      }
    );

    saveUserToLocalStorage(response.data);
    return response.data;
  } catch (error: any) {
    throw new Error(`Login Failed`);
  }
}

export async function setupProfileUpdate(
  firstName: string,
  lastName: string,
  dateOfBirth: string,
  email: string,
  phoneNumber: string,
  gender: string
): Promise<User> {
  try {
    const response = await api.post(
      '/auth/update-user',
      {
        email,
        firstName,
        lastName,
        dateOfBirth,
        phoneNumber,
        gender,
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true, // Ensure cookies are sent with the request
      }
    );
    saveUserToLocalStorage(response.data); // Save user data if needed
    return response.data;
  } catch (error: any) {
    throw new Error(`${error} Updating Profile Failed`);
  }
}

export function getUser(): User | null {
  // First check local storage
  const storedUser = localStorage.getItem(LOCAL_STORAGE_USER_KEY);

  if (storedUser) {
    return JSON.parse(storedUser);
  }

  return null;
}

export function saveUserToLocalStorage(user: User): void {
  localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(user));
}
