export type UserType = {
  id: string;
  chatId: string;
  userName: string;
  email: string;
  fullName: string;
  profileImageUrl: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  phoneNumber: string;
  country: string;
  rememberMe: boolean;
  isDarkModeOn: boolean;
  isDriver: boolean;
};
