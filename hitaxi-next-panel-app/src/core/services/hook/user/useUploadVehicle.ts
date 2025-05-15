import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { UploadVehicleImage } from "../../api/user/upload-vehicle";

type propType = {
  formData: FormData;
  id: string;
};

export function useUploadVehicle() {
  const queryClient = useQueryClient();

  const {
    mutate: UploadProfile,
    isSuccess,
    isError,
    isPending,
  } = useMutation({
    mutationFn: ({ formData, id }: propType) =>
      UploadVehicleImage({ formData, id }),
    onSuccess: () => {
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["userVehicles"] });
      }, 1500);
    },
    onError: (error) => {
      throw error;
    },
  });

  const mutate = ({ formData, id }: propType) => {
    const UserDeletePromise = new Promise((resolve, reject) => {
      UploadProfile(
        { formData, id },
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
