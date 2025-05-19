import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "../../api-routs";

async function EditProfile({
  id,
  email,
  firstName,
  lastName,
  dateOfBirth,
  profileImageUrl,
  gender,
  phoneNumber,
  country,
  language,
  IsDarkModeOn,
  chatId,
  fullName,
}: {
  email: string;
  id: string;
  firstName?: string;
  fullName?: string;
  lastName?: string;
  profileImageUrl?: string;
  gender?: string;
  phoneNumber?: string;
  country?: string;
  language?: string;
  p256dh?: string;
  auth?: string;
  dateOfBirth?: string;
  chatId?: string;
  IsDarkModeOn?: boolean;
}) {
  try {
    const response = await http.put(ApiRoutes.editProfile + `?userId=${id}`, {
      Email: email,
      chatId: chatId,
      FirstName: firstName,
      fullName,
      dateOfBirth: dateOfBirth,
      LastName: lastName,
      ProfileImageUrl: profileImageUrl,
      Gender: gender,
      PhoneNumber: phoneNumber,
      Country: country,
      Language: language,
      IsDarkModeOn: IsDarkModeOn,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { EditProfile };
