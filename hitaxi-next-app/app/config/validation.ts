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

// Check if a value is a non-empty string
export const isValidString = (value: any): boolean => typeof value === 'string' && value.trim() !== '';

// Check if a URL is valid
export const isValidUrl = (url: string): boolean => {
  try {
    if (!url) return false;
    // Handle special case for "sample.com"
    if (url === "sample.com") return false;
    
    // Check if it's an Azure blob storage URL
    if (url.includes('blob.core.windows.net')) {
      return true;
    }
    
    // For other URLs, try to create a URL object
    return url.startsWith('http://') || url.startsWith('https://');
  } catch {
    return false;
  }
};

// Check if an email is valid
export const isValidEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Check if a date is valid
export const isValidDate = (date: any): boolean => !isNaN(Date.parse(date));

// Check if a phone number is valid (basic format)
export const isValidPhoneNumber = (phone: string): boolean => /^[+]?[0-9\s-]{7,15}$/.test(phone);

// Check if a number is valid
export const isValidNumber = (value: any): boolean => typeof value === 'number' && !isNaN(value);

// Validate non-null/undefined values
export const isDefined = (value: any): boolean => value !== null && value !== undefined;

// Validate an object (optional: specific shape)
export const isValidObject = (obj: any): boolean => typeof obj === 'object' && obj !== null;

// Validate an array
export const isValidArray = (arr: any): boolean => Array.isArray(arr) && arr.length > 0;
