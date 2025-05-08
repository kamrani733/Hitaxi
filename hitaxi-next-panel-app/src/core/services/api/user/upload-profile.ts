/* eslint-disable @typescript-eslint/no-explicit-any */
import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "../../api-routs";

async function UploadProfileImage(formData: FormData): Promise<any> {
  try {
    const response = await http.post(ApiRoutes.uploadProfileImage, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { UploadProfileImage };
