"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { DeleteUser } from "../../api/user/delete-user";

export function useDeleteUser() {
  const queryClient = useQueryClient();

  const { mutate: DeleteUserMutation, isPending } = useMutation({
    mutationFn: ({ email }: { email: string }) => DeleteUser({ email }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (email: { email: string }) => {
    const UserDeletePromise = new Promise((resolve, reject) => {
      DeleteUserMutation(email, {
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

  return { mutate, isPending };
}
