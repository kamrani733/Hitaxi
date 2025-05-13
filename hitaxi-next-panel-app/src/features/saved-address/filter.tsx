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
import { useState } from "react";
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
  const { users, isLoading } = useGetAllUsers();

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
    <div className="relative">
      <Form {...form}>
        <form className="space-y-4">
          <FormField
            control={form.control}
            name="userId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>User</FormLabel>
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
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      {isLoading ? (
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
