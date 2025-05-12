import { useQuery } from "@tanstack/react-query";
import { getPolicies } from "../../api/policy/policies";
import { Policy } from "@/core/types/policy";

export default function useGetAllPolicies() {
  const { data, isLoading, isError, error } = useQuery<Policy[]>({
    queryKey: ["policies"],
    queryFn: () => getPolicies({}),
  });

  const policies = data || [];
  const totalPolicies = policies.length;

  return { policies, totalPolicies, isLoading, isError, error };
} 