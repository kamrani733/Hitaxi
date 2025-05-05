/* eslint-disable @typescript-eslint/no-explicit-any */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateName = (name: string): boolean => {
  return name.trim().length > 0;
};

export const validatePhoneNumber = (phoneNumber: string): boolean => {
  const phoneRegex = /^[0-9]+$/;
  return phoneNumber.length >= 10 && phoneRegex.test(phoneNumber);
};

export const validateCountry = (country: string): boolean => {
  return country.trim().length > 0;
};

export const validateGender = (gender: Set<string>): boolean => {
  return gender.size > 0;
};

export const validateDate = (date: Date | undefined): boolean => {
  return date !== undefined && !isNaN(date.getTime());
};

export const isValidString = (value: any): boolean =>
  typeof value === "string" && value.trim() !== "";

export const isValidUrl = (url: string): boolean => {
  try {
    if (!url) return false;

    if (url === "sample.com") return false;

    if (url.includes("blob.core.windows.net")) {
      return true;
    }

    return url.startsWith("http://") || url.startsWith("https://");
  } catch {
    return false;
  }
};

export const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const isValidDate = (date: any): boolean => !isNaN(Date.parse(date));

export const isValidPhoneNumber = (phone: string): boolean =>
  /^[+]?[0-9\s-]{7,15}$/.test(phone);

export const isValidNumber = (value: any): boolean =>
  typeof value === "number" && !isNaN(value);

export const isDefined = (value: any): boolean =>
  value !== null && value !== undefined;

export const isValidObject = (obj: any): boolean =>
  typeof obj === "object" && obj !== null;

export const isValidArray = (arr: any): boolean =>
  Array.isArray(arr) && arr.length > 0;
