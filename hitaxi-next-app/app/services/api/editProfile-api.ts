import http from '@/app/services/interceptor/index.interceptor';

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
    const response = await http.put(
      'https://localhost:7217/api/user/edit-profile',
      {
        Email: email,
        FirstName: firstName,
        LastName: lastName,
        ProfileImageUrl: profileImageUrl,
        Gender: gender,
        PhoneNumber: phoneNumber,
        Country: country,
        Language: language,
      }
    );
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

export { EditProfile };
