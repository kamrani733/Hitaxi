import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function EditProfile({
  email,
  firstName,
  lastName,
  dateOfBirth,
  profileImageUrl,
  gender,
  phoneNumber,
  country,
  language,
  p256dh,
  auth,
  url,
  IsDarkModeOn,
}: {
  email: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl: string;
  gender: string;
  phoneNumber: string;
  country: string;
  language: string;
  p256dh?: string;
  auth?: string;
  dateOfBirth?: string;
  url?: string;
  IsDarkModeOn?: boolean;
}) {
  try {
    const response = await http.put(ApiRoutes.editProfile, {
      Email: email,
      FirstName: firstName,
      dateOfBirth: dateOfBirth,
      LastName: lastName,
      ProfileImageUrl: profileImageUrl == null ? '' : profileImageUrl,
      Gender: gender,
      PhoneNumber: phoneNumber,
      Country: country,
      Language: language,
      IsDarkModeOn: IsDarkModeOn,
      NotifKeys: { p256dh: p256dh, auth: auth, url: url },
    });
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error; // Re-throw the error for React Query to handle it
  }
}

export { EditProfile };
