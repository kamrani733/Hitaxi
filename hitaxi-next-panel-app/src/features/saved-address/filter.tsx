"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import useGetAllUsers from "@/core/services/hook/user/useGetAllUsers";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  userId: z.string().optional(),
  searchTerm: z.string(),
});

type FilterValues = z.infer<typeof formSchema>;

interface FilterProps {
  onFilterChange: (values: { userId?: string; searchTerm?: string }) => void;
  isFilterApplied: boolean;
  onClearFilter: () => void;
}

export default function Filter({
  onFilterChange,
  isFilterApplied,
  onClearFilter,
}: FilterProps) {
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
      userId: undefined,
      searchTerm: "",
    },
  });

  const handleSelectionChange = (value: string) => {
    // If the value is "all", convert it to undefined to reset the filter
    const userId = value === "all" ? undefined : value;
    onFilterChange({ userId, searchTerm: undefined });
  };

  return (
    <div>
      <Form {...form}>
        <form>
          <FormField
            control={form.control}
            name="userId"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Filter by user</FormLabel> */}
                <FormControl>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      handleSelectionChange(value);
                    }}
                    defaultValue={field.value || "all"}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a user" />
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
            form.reset({ userId: undefined, searchTerm: "" });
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
