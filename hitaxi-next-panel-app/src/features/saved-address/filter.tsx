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
import { useState, useEffect } from "react";
import { X } from "lucide-react";

const formSchema = z.object({
  userId: z.string().optional(),
});

type FilterValues = z.infer<typeof formSchema>;

interface FilterProps {
  onFilterChange: (values: FilterValues) => void;
  isFilterApplied: boolean;
  onClearFilter: () => void;
}

// Sample user data - in a real app, this would be fetched from an API
const SAMPLE_USERS = [
  { id: "user1", name: "User 1" },
  { id: "user2", name: "User 2" },
  { id: "user3", name: "User 3" },
];

export default function Filter({ onFilterChange, isFilterApplied, onClearFilter }: FilterProps) {
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<FilterValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userId: undefined,
    },
  });

  const handleSubmit = (values: FilterValues) => {
    // If the value is "all", convert it to undefined to reset the filter
    if (values.userId === "all") {
      values.userId = undefined;
    }
    onFilterChange(values);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-2">
        <Button 
          type="button" 
          variant={isFilterApplied ? "default" : "outline"} 
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
        >
          Filter
          {isFilterApplied && (
            <span className="ml-1 rounded-full bg-primary-foreground text-primary w-5 h-5 flex items-center justify-center text-xs">
              1
            </span>
          )}
        </Button>
        
        {isFilterApplied && (
          <Button 
            type="button" 
            variant="ghost" 
            size="sm"
            onClick={onClearFilter}
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 z-50 w-[260px] p-4 rounded-md shadow-md border border-gray-200 bg-white">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="userId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>User</FormLabel>
                    <FormControl>
                      <Select 
                        onValueChange={field.onChange} 
                        defaultValue={field.value || "all"}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a user" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Users</SelectItem>
                          {SAMPLE_USERS.map(user => (
                            <SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                  </FormItem>
                )}
              />

              <div className="flex justify-end gap-2">
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">Apply</Button>
              </div>
            </form>
          </Form>
        </div>
      )}
    </div>
  );
} 