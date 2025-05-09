import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "../../api-routs";

async function UploadProfileImage({
  formData,
  userId,
}: {
  formData: FormData;
  userId: string;
}) {
  const params = { userId: userId };
  try {
    const response = await http.post(
      ApiRoutes.uploadProfileImage + `?userId=${userId}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { UploadProfileImage };
