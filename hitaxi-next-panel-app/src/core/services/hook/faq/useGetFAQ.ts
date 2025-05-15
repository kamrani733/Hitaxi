import { useQuery } from "@tanstack/react-query";
import { getFAQById } from "../../api/faq/faqs";
import { FAQ } from "@/core/types/faq";

export default function useGetFAQ({ faqId }: { faqId: string }) {
  const { data, isLoading, isError, error } = useQuery<FAQ>({
    queryKey: ["faq", faqId],
    queryFn: () => getFAQById(faqId),
  });

  const faq = data;

  return { faq, isLoading, isError, error };
} 