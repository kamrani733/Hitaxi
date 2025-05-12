import { useQuery } from "@tanstack/react-query";
import { getPolicyById } from "../../api/policy/policies";
import { Policy } from "@/core/types/policy";

export default function useGetPolicy({ policyId }: { policyId: string }) {
  const { data, isLoading, isError, error } = useQuery<Policy>({
    queryKey: ["policy", policyId],
    queryFn: () => getPolicyById(policyId),
  });

  const policy = data;

  return { policy, isLoading, isError, error };
} 