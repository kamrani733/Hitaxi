import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function EditProfile({
  email,
  firstName,
  lastName,
  profileImageUrl,
  gender,
  phoneNumber,
  country,
  language,
}: {
  email: string;
  firstName: string;
  lastName: string;
  profileImageUrl: string;
  gender: string;
  phoneNumber: string;
  country: string;
  language: string;
}) {
  try {
    const response = await http.put(ApiRoutes.editProfile, {
      Email: email,
      FirstName: firstName,
      LastName: lastName,
      ProfileImageUrl: profileImageUrl,
      Gender: gender,
      PhoneNumber: phoneNumber,
      Country: country,
      Language: language,
    });
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error; // Re-throw the error for React Query to handle it
  }
}

export { EditProfile };
