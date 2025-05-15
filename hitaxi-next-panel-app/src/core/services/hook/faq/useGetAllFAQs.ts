import { useQuery } from "@tanstack/react-query";
import { getFAQs } from "../../api/faq/faqs";
import { FAQ } from "@/core/types/faq";

export default function useGetAllFAQs() {
  const { data, isLoading, isError, error } = useQuery<FAQ[]>({
    queryKey: ["faqs"],
    queryFn: () => getFAQs({}),
  });

  const faqs = data || [];
  const totalFAQs = faqs.length;

  return { faqs, totalFAQs, isLoading, isError, error };
} 