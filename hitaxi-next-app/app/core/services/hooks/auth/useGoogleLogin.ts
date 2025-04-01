'use client';

import { useMutation } from '@tanstack/react-query';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { GoogleLogin } from '../../api/auth/google-login';

export function useLoginGoogle() {
  const router = useRouter();

  const { mutate, isPending, data } = useMutation({
    mutationFn: async ({ tokenId }: { tokenId: string }) => {
      const response = await GoogleLogin({ tokenId });
      console.log('Google Login Response:', response); // Log full response
      return response; // Return response for use in components
    },
    onSuccess: (data) => {
      toast.success('Login Successful');
      console.log('Received Token:', data?.token);
      router.push('/home');
    },
    onError: (err) => {
      toast.error('Login Failed, try again');
      console.error('Google Login Error:', err);
    },
  });

  // Show loading toast only when login is in progress
  useEffect(() => {
    if (isPending) {
      toast.loading('Logging in...', { id: 'LoadingToast' });
    } else {
      toast.dismiss('LoadingToast');
    }
  }, [isPending]);

  return { mutate, isPending, data }; // Expose data to components
}
