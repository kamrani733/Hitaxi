import { useMutation } from "@tanstack/react-query";
import { UploadProfileImage } from "../../api/user/upload-profile";
import { toast } from "sonner";

export function useUploadProfile() {
  const {
    mutate: UploadProfile,
    isSuccess,
    isError,
    isPending,
  } = useMutation({
    mutationFn: (formData: FormData) => UploadProfileImage(formData),
    onError: (error) => {
      throw error;
    },
  });

  const mutate = (formData: FormData) => {
    const UserDeletePromise = new Promise((resolve, reject) => {
      UploadProfile(formData, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(UserDeletePromise, {
      loading: "Deleting User",
      success: () => "User Deleted Successfully ",
      error: (err) => `Delete failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isSuccess, isError, isPending };
}
