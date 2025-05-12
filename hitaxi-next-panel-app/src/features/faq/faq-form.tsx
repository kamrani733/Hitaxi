"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCreateFAQ } from "@/core/services/hook/faq/useCreateFAQ";
import { useEditFAQ } from "@/core/services/hook/faq/useEditFAQ";
import { FAQFormData } from "@/core/types/faq";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  question: z.string().min(1, { message: "Question is required" }),
  answer: z.string().min(1, { message: "Answer is required" }),
  keyword: z.string().min(1, { message: "Category is required" }),
});

type FAQFormProps = {
  isEditing?: boolean;
  initialData?: {
    id: string;
    question: string;
    answer: string;
    keyword: string;
  };
};

const categories = [
  "General",
  "Payment",
  "Registration",
  "Account",
  "Driver",
  "Trip",
  "Safety",
  "Service",
  "Other"
];

export default function FAQForm({ isEditing, initialData }: FAQFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mutate: createFAQ, isPending: isCreating } = useCreateFAQ();
  const { mutate: editFAQ, isPending: isUpdating } = useEditFAQ();

  const form = useForm<FAQFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: initialData?.question || "",
      answer: initialData?.answer || "",
      keyword: initialData?.keyword || "",
    },
  });

  const onSubmit = async (values: FAQFormData) => {
    setIsSubmitting(true);
    
    try {
      if (initialData) {
        console.log("Editing FAQ:", initialData.id, values);
        await editFAQ({
          id: initialData.id,
          data: values,
        });
      } else {
        console.log("Creating FAQ:", values);
        await createFAQ(values);
      }
      
      // Wait a short time for toast notifications to be seen
      setTimeout(() => {
        // Only redirect on success
        router.push("/faq");
      }, 1000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setIsSubmitting(false);
    }
  };

  const isPending = isCreating || isUpdating || isSubmitting;

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Link href="/faq" className="mr-2">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        {/* <h1 className="font-medium text-lg md:text-xl">
          {initialData ? "Edit FAQ" : "Create FAQ"}
        </h1> */}
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="question"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Question</FormLabel>
                <FormControl>
                  <Input placeholder="What is the question?" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="answer"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Answer</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Provide a detailed answer"
                    className="min-h-[150px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="keyword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? "Update FAQ" : "Create FAQ"}
          </Button>
        </form>
      </Form>
    </div>
  );
} 