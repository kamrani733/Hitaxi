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

const formSchema = z.object({
  category: z.number().optional(),
});

type FilterValues = z.infer<typeof formSchema>;

interface ChatFilterProps {
  category?: number;
  onFilterChange: (values: { category?: number }) => void;
  isFilterApplied: boolean;
  onClearFilter: () => void;
}

export default function ChatFilter({
  category,
  onFilterChange,
  isFilterApplied,
  onClearFilter,
}: ChatFilterProps) {
  const form = useForm<FilterValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: category,
    },
  });

  const handleSelectionChange = (value: string) => {
    const categoryValue = Number(value);
    onFilterChange({ 
      category: categoryValue === ChatCategory.All ? undefined : categoryValue 
    });
  };

  return (
    <div className="flex items-center gap-2">
      <Form {...form}>
        <form>
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(Number(value));
                      handleSelectionChange(value);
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
        </form>
      </Form>

      {isFilterApplied && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            form.reset({ category: undefined });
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