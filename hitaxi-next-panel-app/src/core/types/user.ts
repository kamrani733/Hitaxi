export interface User {
  id: string;
  isCustomerService: boolean;
  chatId: string;
  userName: string;
  email: string;
  fullName: string;
  profileImageUrl: string | null;
  dateOfBirth: string | null;
  gender: string;
  phoneNumber: string;
  country: string;
  language: string;
  rememberMe: boolean;
  isDarkModeOn: boolean;
  isDriver: boolean;
}
