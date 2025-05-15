"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { DeleteAddress } from "../../api/user/delete-address";

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  const { mutate: DeleteAdderssMutation, isPending } = useMutation({
    mutationFn: ({ id }: { id: string }) => DeleteAddress({ id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userAddress"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (id: { id: string }) => {
    const AddressDeletePromise = new Promise((resolve, reject) => {
      DeleteAdderssMutation(id, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(AddressDeletePromise, {
      loading: "Deleting Address",
      success: () => "Address Deleted Successfully ",
      error: (err) => `Delete failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
}
