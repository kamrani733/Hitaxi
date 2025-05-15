"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFAQ } from "../../api/faq/faqs";
import { toast } from "sonner";
import { CreateFAQData, MutationCallbacks } from "@/core/types/faq";

export function useCreateFAQ() {
  const queryClient = useQueryClient();

  const { mutate: CreateFAQMutation, isPending } = useMutation({
    mutationFn: (data: CreateFAQData) => createFAQ(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
    onError: (err) => {
      console.error("Create FAQ error:", err);
    },
  });

  const mutate = (data: CreateFAQData, callbacks?: MutationCallbacks) => {
    // Create a promise that will be resolved or rejected based on the mutation result
    const faqCreatePromise = new Promise((resolve, reject) => {
      try {
        CreateFAQMutation(data, {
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

    // Use the promise with toast
    toast.promise(faqCreatePromise, {
      loading: "Creating FAQ...",
      success: "FAQ Created Successfully!",
      error: (err) => `Creation failed: ${err?.message || "Unknown error"}`,
    });

    return faqCreatePromise;
  };

  return { mutate, isPending };
} 