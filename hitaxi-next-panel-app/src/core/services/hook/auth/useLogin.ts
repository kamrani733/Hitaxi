"use client";

import { useMutation } from "@tanstack/react-query";
import { Login } from "../../api/auth/login-api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useLogin() {
  const router = useRouter();

  const { mutate: loginMutation, isPending } = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      Login({ email, password }),
    onSuccess: () => {
      router.push("/dashboard");
    },
    onError: (err) => {
      console.log(err);
    },
  });

  const mutate = (data: { email: string; password: string }) => {
    const loginPromise = new Promise((resolve, reject) => {
      loginMutation(data, {
        onSuccess: (result) => resolve(result),
        onError: (error) => reject(error),
      });
    });

    toast.promise(loginPromise, {
      loading: "Logging in...",
      success: () => "Login successful!",
      error: (err) => `Login failed: ${err.message || "Unknown error"}`,
    });
  };

  return { mutate, isPending };
}
