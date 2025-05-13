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
import { categoryColors } from "@/core/utils/category-colors";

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

const categories = Object.keys(categoryColors);

export default function FAQForm({ isEditing: isEditMode, initialData }: FAQFormProps) {
  const router = useRouter();
  const { mutate: createFAQ, isPending: isCreating } = useCreateFAQ();
  const { mutate: editFAQ, isPending: isUpdating } = useEditFAQ();
  const isPending = isCreating || isUpdating;

  const form = useForm<FAQFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      question: initialData?.question || "",
      answer: initialData?.answer || "",
      keyword: initialData?.keyword || "",
    },
  });

  const onSubmit = (data: FAQFormData) => {
    if (isEditMode && initialData) {
      editFAQ(
        { 
          id: initialData.id,
          data: {
            question: data.question,
            answer: data.answer,
            keyword: data.keyword
          }
        },
        {
          onSuccess: () => {
            router.push("/faq");
          },
        }
      );
    } else {
      createFAQ(data, {
        onSuccess: () => {
          router.push("/faq");
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.back()}
          className="h-8 w-8"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-3xl">
          {isEditMode ? "Edit FAQ" : "Create New FAQ"}
        </h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="question"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Question</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your question" {...field} />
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
                    placeholder="Enter your answer"
                    className="min-h-[200px]"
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
                <FormLabel>Keyword </FormLabel>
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
            {isEditMode ? "Update FAQ" : "Create FAQ"}
          </Button>
        </form>
      </Form>
    </div>
  );
} 