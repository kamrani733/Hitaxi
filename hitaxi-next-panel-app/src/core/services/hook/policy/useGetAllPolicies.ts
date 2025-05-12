import { useQuery } from "@tanstack/react-query";
import { getPolicies } from "../../api/policy/policies";
import { Policy } from "../../api/policy/policies";

type ResponseType = {
  policies: Policy[];
  totalPolicies: number;
};

export default function useGetAllPolicies() {
  const { data, isLoading, isError, error } = useQuery<ResponseType>({
    queryKey: ["policies"],
    queryFn: () => getPolicies({}),
  });

  const totalPolicies = data?.totalPolicies;
  const policies = data?.policies;

  return { policies, totalPolicies, isLoading, isError, error };
} 