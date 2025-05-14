"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteConversation } from "../../api/chat/conversations";

export function useDeleteConversation() {
  const queryClient = useQueryClient();

  const { mutate: DeleteConversationMutation, isPending } = useMutation({
    mutationFn: (id: string) => deleteConversation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (id: string) => {
    const ConversationDeletePromise = new Promise((resolve, reject) => {
      DeleteConversationMutation(id, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(ConversationDeletePromise, {
      loading: "Deleting Conversation",
      success: () => "Conversation Deleted Successfully",
      error: (err) => `Delete failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
} 