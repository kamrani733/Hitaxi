"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateFAQ } from "../../api/faq/faqs";
import { toast } from "sonner";
import { EditFAQParams, MutationCallbacks } from "@/core/types/faq";

export function useEditFAQ() {
  const queryClient = useQueryClient();

  const { mutate: EditFAQMutation, isPending } = useMutation({
    mutationFn: ({ id, data }: EditFAQParams) => updateFAQ(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
    onError: (err) => {
      console.error("Edit FAQ error:", err);
    },
  });

  const mutate = (params: EditFAQParams, callbacks?: MutationCallbacks) => {
    // Create a promise that will be resolved or rejected based on the mutation result
    const faqEditPromise = new Promise((resolve, reject) => {
      try {
        EditFAQMutation(params, {
          onSuccess: (result) => {
            console.log("Edit successful:", result);
            if (callbacks?.onSuccess) callbacks.onSuccess(result);
            resolve(result);
          },
          onError: (error: Error) => {
            console.error("Edit error in promise:", error);
            if (callbacks?.onError) callbacks.onError(error);
            reject(error);
          },
        });
      } catch (error) {
        console.error("Unexpected error in edit mutation:", error);
        reject(error);
      }
    });

    // Use the promise with toast
    toast.promise(faqEditPromise, {
      loading: "Updating FAQ...",
      success: "FAQ Updated Successfully!",
      error: (err) => `Update failed: ${err?.message || "Unknown error"}`,
    });

    return faqEditPromise;
  };

  return { mutate, isPending };
} 