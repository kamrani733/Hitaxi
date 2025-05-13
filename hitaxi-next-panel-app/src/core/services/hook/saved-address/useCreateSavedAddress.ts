"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSavedAddress } from "../../api/saved-address/savedAddresses";
import { toast } from "sonner";
import { CreateSavedAddressData, MutationCallbacks } from "@/core/types/savedAddress";

export function useCreateSavedAddress() {
  const queryClient = useQueryClient();

  const { mutate: CreateSavedAddressMutation, isPending } = useMutation({
    mutationFn: (data: CreateSavedAddressData) => createSavedAddress(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savedAddresses"] });
    },
    onError: (err) => {
      console.error("Create saved address error:", err);
    },
  });

  const mutate = (data: CreateSavedAddressData, callbacks?: MutationCallbacks) => {
    const savedAddressCreatePromise = new Promise((resolve, reject) => {
      try {
        CreateSavedAddressMutation(data, {
          onSuccess: (result) => {
            console.log("Create successful:", result);
            if (callbacks?.onSuccess) callbacks.onSuccess(result);
            resolve(result);
          },
          onError: (error: Error) => {
            console.error("Create error in promise:", error);
            if (callbacks?.onError) callbacks.onError(error);
            reject(error);
          },
        });
      } catch (error) {
        console.error("Unexpected error in create mutation:", error);
        reject(error);
      }
    });

    toast.promise(savedAddressCreatePromise, {
      loading: "Creating Saved Address...",
      success: "Saved Address Created Successfully!",
      error: (err) => `Creation failed: ${err?.message || "Unknown error"}`,
    });

    return savedAddressCreatePromise;
  };

  return { mutate, isPending };
} 