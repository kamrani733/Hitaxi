"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Policy } from "@/core/types/policy";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { useDeletePolicy } from "@/core/services/hook/policy/useDeletePolicy";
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
import { AxiosError } from "axios";

export const PolicyColumns: ColumnDef<Policy>[] = [
  {
    accessorKey: "title",
    header: "Title",
    cell: ({ row }) => {
      const title = row.getValue("title") as string;
      return <div className="font-medium">{title}</div>;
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
      const [copied, setCopied] = useState(false);
      const router = useRouter();
      const { mutate: deletePolicy } = useDeletePolicy();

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
        deletePolicy(policy.id);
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
                onClick={() => router.push(`/policy/${policy.id}`)}
                className="flex gap-2 cursor-pointer"
              >
                  View
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.push(`/policy/edit/${policy.id}`)}
                className="flex gap-2 cursor-pointer"
              >
                  Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => copyToClipboard(policy.id)}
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
export const handlePolicyRowClick = (policy: Policy, router: any) => {
  router.push(`/policy/${policy.id}`);
}; 