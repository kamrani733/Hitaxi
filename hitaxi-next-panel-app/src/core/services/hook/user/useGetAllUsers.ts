import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../../api/user/users";
import { User } from "@/core/types/user";
import { useSearchParams } from "next/navigation";

type ResponseType = {
  users: User[];
  totalUsers: number;
};

export default function useGetAllUsers() {
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || 10;
  const roleFilter = searchParams.get("roleFilter") || "User";

  const { data, isLoading, isError, error } = useQuery<ResponseType>({
    queryKey: ["users", page, perPage, roleFilter],
    queryFn: () => getUsers({ page, perPage, roleFilter }),
  });

  const totalUsers = data?.totalUsers;
  const users = data?.users;

  return { users, totalUsers, isLoading, isError, error };
}
