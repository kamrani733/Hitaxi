import { useMutation } from "@tanstack/react-query";
import { UploadProfileImage } from "../../api/user/upload-profile";
import { toast } from "sonner";

type propType = {
  formData: FormData;
  userId: string;
};

export function useUploadProfile() {
  const {
    mutate: UploadProfile,
    isSuccess,
    isError,
    isPending,
  } = useMutation({
    mutationFn: ({ formData, userId }: propType) =>
      UploadProfileImage({ formData, userId }),
    onError: (error) => {
      throw error;
    },
  });

  const mutate = ({ formData, userId }: propType) => {
    const UserDeletePromise = new Promise((resolve, reject) => {
      UploadProfile(
        { formData, userId },
        {
          onSuccess: (result) => resolve(result),
          onError: (error) => reject(error),
        }
      );
    });

    toast.promise(UserDeletePromise, {
      loading: "Uploading Image",
      success: () => "Image Uploaded Successfully ",
      error: (err) => `Upload failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isSuccess, isError, isPending };
}
