"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePolicy } from "../../api/policy/policies";
import { toast } from "sonner";

type PolicyData = {
  title?: string;
  text?: string;
};

export function useEditPolicy() {
  const queryClient = useQueryClient();

  const { mutate: EditPolicyMutation, isPending } = useMutation({
    mutationFn: ({ id, data }: { id: string; data: PolicyData }) => updatePolicy(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["policies"] });
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = ({ id, data }: { id: string; data: PolicyData }) => {
    const PolicyEditPromise = new Promise((resolve, reject) => {
      EditPolicyMutation({ id, data }, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(PolicyEditPromise, {
      loading: "Updating Policy",
      success: () => "Policy Updated Successfully",
      error: (err) => `Update failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
} 