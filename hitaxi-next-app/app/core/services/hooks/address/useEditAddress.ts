import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Address } from '@/app/core/types/Address.type';
import { EditAddress } from '../../api/address/edit-address';
import { useTranslation } from 'react-i18next';

export function useEditAddress() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { t } = useTranslation('profile');

  const { mutate, isPending } = useMutation({
    mutationFn: ({ AddressId, AddressObj }: { AddressId: string; AddressObj: Address }) =>
      EditAddress({ AddressId, AddressObj }), // Pass an object instead of separate arguments
    onMutate: () => {
      toast.loading(t('Updating Address ...'), { id: 'LoadingToast' }); // show loading toast when mutation starts
    },
    onSuccess: () => {
      toast.success(t('Address updated successfully'));
      queryClient.invalidateQueries({ queryKey: ['Addresses'] }); // invalidate Addresses query to refetch the updated list
      router.push('/profile/address'); // navigate to address list
    },
    onError: (error: any) => {
      toast.error(error.message || 'Something went wrong');
      router.push('/profile/address'); // redirect in case of error
    },
    onSettled: () => {
      toast.dismiss('LoadingToast'); // dismiss the loading toast once mutation is settled (success or error)
    },
  });

  return { mutate, isPending };
}
