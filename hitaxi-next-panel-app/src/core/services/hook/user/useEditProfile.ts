import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EditProfile } from "../../api/user/edit-profile";
import { toast } from "sonner";

export function useEditProfile() {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: ({
      id,
      email,
      firstName,
      lastName,
      profileImageUrl,
      gender,
      phoneNumber,
      country,
      language,
      dateOfBirth,
      IsDarkModeOn,
      chatId,
      fullName,
    }: {
      id: string;
      email: string;
      firstName?: string;
      fullName?: string;
      lastName?: string;
      profileImageUrl?: string;
      gender?: string;
      phoneNumber?: string;
      country?: string;
      language?: string;
      dateOfBirth?: string;
      IsDarkModeOn?: boolean;
      chatId?: string;
    }) =>
      EditProfile({
        id,
        email,
        firstName,
        fullName,
        lastName,
        dateOfBirth,
        profileImageUrl,
        gender,
        phoneNumber,
        IsDarkModeOn,
        country,
        language,
        chatId,
      }),
    onSuccess: () => {
      toast.success("Profile updated successfully");
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (error) => {
      toast.error("Failed to update profile");
      throw error;
    },
  });

  return { mutate, isPending };
}
