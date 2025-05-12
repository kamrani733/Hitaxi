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
import { useCreatePolicy } from "@/core/services/hook/policy/useCreatePolicy";
import { useEditPolicy } from "@/core/services/hook/policy/useEditPolicy";
import { PolicyFormData } from "@/core/types/policy";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";

const formSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  text: z.string().min(1, { message: "Content is required" }),
});

type PolicyFormProps = {
  isEditing?: boolean;
  initialData?: {
    id: string;
    title: string;
    text: string;
  };
};

export default function PolicyForm({ isEditing, initialData }: PolicyFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mutate: createPolicy, isPending: isCreating } = useCreatePolicy();
  const { mutate: editPolicy, isPending: isUpdating } = useEditPolicy();

  const form = useForm<PolicyFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      text: initialData?.text || "",
    },
  });

  const onSubmit = async (values: PolicyFormData) => {
    setIsSubmitting(true);
    
    try {
      if (initialData) {
        await new Promise<void>((resolve, reject) => {
          editPolicy(
            {
              id: initialData.id,
              data: values,
            },
            {
              onSuccess: () => {
                resolve();
              },
              onError: (error: Error) => {
                reject(error);
              },
            }
          );
        });
      } else {
        await new Promise<void>((resolve, reject) => {
          createPolicy(
            values,
            {
              onSuccess: () => {
                resolve();
              },
              onError: (error: Error) => {
                reject(error);
              },
            }
          );
        });
      }
      
      // Only redirect on success
      router.push("/policy");
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isPending = isCreating || isUpdating || isSubmitting;

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <Link href="/policy" className="mr-2">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="font-medium text-lg md:text-xl">
          {initialData ? "Edit Policy" : "Create Policy"}
        </h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Policy title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="text"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Policy content"
                    className="min-h-[200px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? "Update Policy" : "Create Policy"}
          </Button>
        </form>
      </Form>
    </div>
  );
} 