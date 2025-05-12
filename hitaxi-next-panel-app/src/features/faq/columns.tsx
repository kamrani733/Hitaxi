"use client";

import { ColumnDef } from "@tanstack/react-table";
import { FAQ } from "@/core/types/faq";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Pencil, Trash, ExternalLink } from "lucide-react";
import { useDeleteFAQ } from "@/core/services/hook/faq/useDeleteFAQ";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import Link from "next/link";

export const FAQColumns: ColumnDef<FAQ>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => {
      const id = row.getValue("id") as string;
      return <div className="text-xs text-gray-500">{id.substring(0, 8)}...</div>;
    },
  },
  {
    accessorKey: "Question",
    header: "Question",
    cell: ({ row }) => {
      const question = row.getValue("Question") as string;
      const id = row.original.id;
      
      return (
        <Link 
          href={`/faq/${id}`} 
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium flex items-center gap-1"
        >
          {question}
          <ExternalLink className="h-3 w-3" />
        </Link>
      );
    }
  },
  {
    accessorKey: "Answer",
    header: "Answer",
    cell: ({ row }) => {
      const answer = row.getValue("Answer") as string;
      // Show truncated content if it's too long
      return <div>{answer && answer.length > 50 ? answer.substring(0, 50) + "..." : answer || "—"}</div>;
    },
  },
  {
    accessorKey: "Keyword",
    header: "Category",
    cell: ({ row }) => {
      const keyword = row.getValue("Keyword") as string;
      return (
        <div className="px-2 py-1 rounded-full bg-gray-100 text-gray-800 text-xs font-medium inline-flex items-center">
          {keyword}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const faq = row.original;
      console.log("FAQ row data:", faq);
      const router = useRouter();
      const { mutate: deleteFAQ } = useDeleteFAQ();

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => router.push(`/faq/${faq.id}`)}
              className="flex gap-2 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" /> View
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.push(`/faq/edit/${faq.id}`)}
              className="flex gap-2 cursor-pointer"
            >
              <Pencil className="w-4 h-4" /> Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => deleteFAQ(faq.id)}
              className="flex gap-2 cursor-pointer text-red-600"
            >
              <Trash className="w-4 h-4" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
]; 