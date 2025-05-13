"use client";

import { ColumnDef } from "@tanstack/react-table";
import { FAQ } from "@/core/types/faq";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { useDeleteFAQ } from "@/core/services/hook/faq/useDeleteFAQ";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { getCategoryColor } from "@/core/utils/category-colors";
import { AxiosError } from "axios";

export const FAQColumns: ColumnDef<FAQ>[] = [
  {
    accessorKey: "question",
    header: "Question",
    cell: ({ row }) => {
      const question = row.getValue("question") as string;
      return <div className="font-medium">{question}</div>;
    }
  },
  {
    accessorKey: "answer",
    header: "Answer",
    cell: ({ row }) => {
      const answer = row.getValue("answer") as string;
      // Show truncated content if it's too long
      return <div>{answer && answer.length > 50 ? answer.substring(0, 50) + "..." : answer || "—"}</div>;
    },
  },
  {
    accessorKey: "keyword",
    header: "Category",
    cell: ({ row }) => {
      const keyword = row.getValue("keyword") as string;
      const { bg, text } = getCategoryColor(keyword);
      return (
        <div className={`px-2 py-1 rounded-full ${bg} ${text} text-xs font-medium inline-flex items-center`}>
          {keyword}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const faq = row.original;
      const [copied, setCopied] = useState(false);
      const router = useRouter();
      const { mutate: deleteFAQ } = useDeleteFAQ();

      const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text).then(
          () => {
            setCopied(true);
            toast.success("ID copied to clipboard");
            setTimeout(() => setCopied(false), 2000);
          },
          (err) => {
            console.error('Could not copy text: ', err);
            toast.error("Failed to copy ID");
          }
        );
      };

      const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent row click when clicking on dropdown
      };

      const handleDelete = () => {
        deleteFAQ(faq.id);
      };

      return (
        <div onClick={handleClick}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => router.push(`/faq/${faq.id}`)}
                className="flex gap-2 cursor-pointer"
              >
                  View
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.push(`/faq/edit/${faq.id}`)}
                className="flex gap-2 cursor-pointer"
              >
                  Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => copyToClipboard(faq.id)}
                className="flex gap-2 cursor-pointer"
              >
                Copy ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleDelete}
                className="flex gap-2 cursor-pointer text-red-600"
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    },
  },
];

// Add a row click handler that can be used in the data table
export const handleFAQRowClick = (faq: FAQ, router: any) => {
  router.push(`/faq/${faq.id}`);
}; 