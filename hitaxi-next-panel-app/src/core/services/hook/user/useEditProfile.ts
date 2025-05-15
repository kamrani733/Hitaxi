import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EditProfile } from "../../api/user/edit-profile";

export function useEditProfile() {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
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
    }: {
      id: string;
      email: string;
      firstName?: string;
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
        email,
        firstName,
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
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
    onError: (error) => {
      throw error;
    },
  });

  return { mutate };
}
