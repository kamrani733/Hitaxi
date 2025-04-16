import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Address } from '../../../types/Address.type';
import { CreateAddress } from '../../api/address/create-address';
import { useTranslation } from 'react-i18next';

export function useCreateAddress() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { t } = useTranslation('profile');
  
  const { mutate, isPending } = useMutation({
    mutationFn: (AddressObj: Address) => CreateAddress(AddressObj),
    onSuccess: () => {
      toast.success(t('Address added successfully'));
      queryClient.invalidateQueries({ queryKey: ['Addresses'] });
      router.push('/profile/address');
    },
    onError: (error) => {
      toast.error(error.message);
      router.push('/profile/address');
      throw error;
    },
  });

  isPending ? toast.loading(t('Creating Address ...'), { id: 'LoadingToast' }) : toast.dismiss('LoadingToast');

  return { mutate, isPending };
}
