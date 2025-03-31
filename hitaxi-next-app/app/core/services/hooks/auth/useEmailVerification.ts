// api/auth/email-verifications.ts
import { useQuery, useMutation } from '@tanstack/react-query';
import { IsEmailVerified, VerifyEmail } from '../../api/auth/email-verifications';
import toast from 'react-hot-toast';

export function useIsEmailVerified(email?: string) {
  return useQuery({
    queryKey: ['email-verified', email],
    queryFn: () => IsEmailVerified({ email: email! }),
    enabled: !!email,
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
}

export function useVerifyEmail() {
  const mutation = useMutation({
    mutationFn: ({ email }: { email: string }) => VerifyEmail({ email }),
    onSuccess: () => {
      toast.success('Verification email sent!');
    },
    onError: (err) => {
      toast.error('Failed to send verification email');
      console.error(err);
    },
  });

  return {
    ...mutation,
    isLoading: mutation.isPending, // Exporting isLoading instead of isPending
  };
}
