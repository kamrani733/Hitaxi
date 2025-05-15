"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { ChatCategory } from "@/core/types/chat";
import { useEffect, useRef } from "react";
import useGetAllUsers from "@/core/services/hook/user/useGetAllUsers";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  category: z.number().optional(),
  userId: z.string().optional(),
});

type FilterValues = z.infer<typeof formSchema>;

interface ChatFilterProps {
  category?: number;
  userId?: string;
  onFilterChange: (values: { category?: number; userId?: string }) => void;
  isFilterApplied: boolean;
  onClearFilter: () => void;
}

export default function ChatFilter({
  category,
  userId,
  onFilterChange,
  isFilterApplied,
  onClearFilter,
}: ChatFilterProps) {
  const { 
    users, 
    isLoading, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage 
  } = useGetAllUsers({
    initialPerPage: 20
  });

  const selectContentRef = useRef<HTMLDivElement>(null);

  // Setup intersection observer for infinite scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.5 }
    );

    const currentSelectContent = selectContentRef.current;
    if (currentSelectContent) {
      // Create a sentinel element at the bottom of the list
      const sentinel = document.createElement('div');
      sentinel.className = 'h-4';
      sentinel.id = 'scroll-sentinel';
      currentSelectContent.appendChild(sentinel);
      observer.observe(sentinel);
    }

    return () => {
      if (currentSelectContent) {
        const sentinel = currentSelectContent.querySelector('#scroll-sentinel');
        if (sentinel) {
          observer.unobserve(sentinel);
          sentinel.remove();
        }
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, users]);

  const form = useForm<FilterValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: category,
      userId: userId,
    },
  });

  const handleCategoryChange = (value: string) => {
    const categoryValue = Number(value);
    onFilterChange({ 
      category: categoryValue === ChatCategory.All ? undefined : categoryValue,
      userId
    });
  };

  const handleUserChange = (value: string) => {
    // If the value is "all", convert it to undefined to reset the filter
    const userIdValue = value === "all" ? undefined : value;
    onFilterChange({ 
      category,
      userId: userIdValue
    });
  };

  return (
    <div className="flex items-center gap-2">
      <Form {...form}>
        <form className="flex items-center gap-2">
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(Number(value));
                      handleCategoryChange(value);
                    }}
                    value={field.value !== undefined 
                      ? field.value.toString() 
                      : ChatCategory.All.toString()}
                  >
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={ChatCategory.All.toString()}>
                        All Messages
                      </SelectItem>
                      <SelectItem value={ChatCategory.CustomerService.toString()}>
                        Customer Service
                      </SelectItem>
                      <SelectItem value={ChatCategory.Trip.toString()}>
                        Trip Related
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="userId"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      handleUserChange(value);
                    }}
                    value={field.value || "all"}
                  >
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Filter by user" />
                    </SelectTrigger>
                    <SelectContent ref={selectContentRef} className="max-h-[300px]">
                      <SelectItem value="all">All Users</SelectItem>
                      {isLoading && !users?.length ? (
                        <div className="p-2">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-full mt-2" />
                          <Skeleton className="h-4 w-full mt-2" />
                        </div>
                      ) : users && users.length > 0 ? (
                        users.map((user) => (
                          <SelectItem key={user.id} value={user.id}>
                            {user.fullName || user.email}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="p-2 text-sm text-gray-500">
                          No users found
                        </div>
                      )}
                      {isFetchingNextPage && (
                        <div className="p-2">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-full mt-2" />
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </FormControl>
              </FormItem>
            )}
          />
        </form>
      </Form>

      {isFilterApplied && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            form.reset({ category: undefined, userId: undefined });
            onClearFilter();
          }}
        >
          <X className="h-4 w-4 mr-1" />
          Clear
        </Button>
      )}
    </div>
  );
} 