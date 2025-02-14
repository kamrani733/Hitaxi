import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function SetupProfile({
  email,
  firstName,
  lastName,
  dateOfBirth,
  gender,
  phoneNumber,
}: {
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
}) {
  try {
    const response = await http.put(ApiRoutes.setupProfile, {
      Email: email,
      FirstName: firstName,
      LastName: lastName,
      Gender: gender,
      PhoneNumber: phoneNumber,
      DateOfBirth: dateOfBirth,
    });
    console.log(response);
    return response.data;
  } catch (error: any) {
    console.log('Error in SetupProfile:', error);
    throw error; // Re-throw the error for React Query to handle it
  }
}

export { SetupProfile };
