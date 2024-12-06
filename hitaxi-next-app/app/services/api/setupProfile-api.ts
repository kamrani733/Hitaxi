import http from '@/app/services/interceptor/index.interceptor';

async function SetupProfile({
  email,
  firstName,
  lastName,
  profileImageUrl,
  dateOfBirth,
  gender,
  phoneNumber,
}: {
  email: string;
  firstName: string;
  lastName: string;
  profileImageUrl: string;
  dateOfBirth: string;
  gender: string;
  phoneNumber: string;
}) {
  try {
    const response = await http.put('/user/setup-profile', {
      Email: email,
      FirstName: firstName,
      LastName: lastName,
      ProfileImageUrl: profileImageUrl,
      Gender: gender,
      PhoneNumber: phoneNumber,
      DateOfBirth: dateOfBirth,
    });
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

export { SetupProfile };
