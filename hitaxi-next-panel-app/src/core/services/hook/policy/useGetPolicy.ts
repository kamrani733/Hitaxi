import { useQuery } from "@tanstack/react-query";
import { getPolicyById } from "../../api/policy/policies";
import { Policy } from "../../api/policy/policies";

type ResponseType = {
  policy: Policy;
};

export default function useGetPolicy({ policyId }: { policyId: string }) {
  const { data, isLoading, isError, error } = useQuery<ResponseType>({
    queryKey: ["policy", policyId],
    queryFn: () => getPolicyById(policyId),
  });

  const policy = data?.policy;

  return { policy, isLoading, isError, error };
} 