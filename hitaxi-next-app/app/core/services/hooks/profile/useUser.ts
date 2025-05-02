import { useQuery } from '@tanstack/react-query';
import { GetUser } from '../../api/profile/get-user';
import { UserEditType } from '@/app/core/types/user.type';

export function useGetUser() {
  const { data, isLoading, isError, error, isSuccess, status } = useQuery({
    queryKey: ['User'],
    queryFn: GetUser,
  });
  const User: UserEditType = data?.user;

  return { User, isLoading, isError, error, isSuccess, status, data };
}
