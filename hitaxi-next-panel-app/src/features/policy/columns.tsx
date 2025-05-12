"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Policy } from "@/core/types/policy";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Pencil, Trash, ExternalLink } from "lucide-react";
import { useDeletePolicy } from "@/core/services/hook/policy/useDeletePolicy";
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

export const PolicyColumns: ColumnDef<Policy>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => {
      const id = row.getValue("id") as string;
      return <div className="text-xs text-gray-500">{id.substring(0, 8)}...</div>;
    },
  },
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => {
      const title = row.getValue("title") as string;
      const id = row.original.id;
      
      return (
        <Link 
          href={`/policy/${id}`} 
          className="text-blue-600 hover:text-blue-800 hover:underline font-medium flex items-center gap-1"
        >
          {title}
          <ExternalLink className="h-3 w-3" />
        </Link>
      );
    }
  },
  {
    accessorKey: "text",
    header: "Content",
    cell: ({ row }) => {
      const text = row.getValue("text") as string;
      // Show truncated content if it's too long
      return <div>{text && text.length > 50 ? text.substring(0, 50) + "..." : text || "—"}</div>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const policy = row.original;
      console.log("Policy row data:", policy);
      const router = useRouter();
      const { mutate: deletePolicy } = useDeletePolicy();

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
              onClick={() => router.push(`/policy/${policy.id}`)}
              className="flex gap-2 cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" /> View
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => router.push(`/policy/edit/${policy.id}`)}
              className="flex gap-2 cursor-pointer"
            >
              <Pencil className="w-4 h-4" /> Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => deletePolicy(policy.id)}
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