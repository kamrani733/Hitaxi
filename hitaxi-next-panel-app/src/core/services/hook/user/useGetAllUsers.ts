import { useInfiniteQuery } from "@tanstack/react-query";
import { getUsers } from "../../api/user/users";
import { User } from "@/core/types/user";
import { useState } from "react";

type ResponseType = {
  users: User[];
  totalUsers: number;
};

interface UseGetAllUsersOptions {
  initialPerPage?: number;
}

export default function useGetAllUsers(options: UseGetAllUsersOptions = {}) {
  const perPage = options.initialPerPage || 10;

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useInfiniteQuery<ResponseType>({
    queryKey: ["users", perPage],
    queryFn: ({ pageParam = 1 }) => {
      return getUsers({
        page: pageParam as number,
        perPage,
        searchTerm: undefined,
        roleFilter: undefined
      });
    },
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.users.length < perPage) return undefined;
      return allPages.length + 1;
    },
    initialPageParam: 1
  });

  // Flatten all pages into a single users array
  const users = data?.pages.flatMap(page => page.users) || [];
  const totalUsers = data?.pages[0]?.totalUsers || 0;

  return {
    users,
    totalUsers,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  };
}
