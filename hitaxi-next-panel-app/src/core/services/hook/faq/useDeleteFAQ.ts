"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteFAQ } from "../../api/faq/faqs";

export function useDeleteFAQ() {
  const queryClient = useQueryClient();

  const { mutate: DeleteFAQMutation, isPending } = useMutation({
    mutationFn: (id: string) => deleteFAQ(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
    onError: (err) => {
      console.error("Delete FAQ error:", err);
    },
  });

  const mutate = (id: string) => {
    const faqDeletePromise = new Promise((resolve, reject) => {
      try {
        DeleteFAQMutation(id, {
          onSuccess: (result) => {
            console.log("Delete successful:", result);
            resolve(result);
          },
          onError: (error: Error) => {
            console.error("Delete error in promise:", error);
            reject(error);
          },
        });
      } catch (error) {
        console.error("Unexpected error in delete mutation:", error);
        reject(error);
      }
    });

    toast.promise(faqDeletePromise, {
      loading: "Deleting FAQ...",
      success: "FAQ Deleted Successfully!",
      error: (err) => `Delete failed: ${err?.message || "Unknown error"}`,
    });

    return faqDeletePromise;
  };

  return { mutate, isPending };
} 