"use client";

import { ColumnDef } from "@tanstack/react-table";
import { SavedAddress } from "@/core/types/savedAddress";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { useDeleteSavedAddress } from "@/core/services/hook/saved-address/useDeleteSavedAddress";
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

export const SavedAddressColumns: ColumnDef<SavedAddress>[] = [
  {
    accessorKey: "addressName",
    header: "Name",
    cell: ({ row }) => {
      const name = row.getValue("addressName") as string;
      return <div className="font-medium">{name}</div>;
    }
  },
  {
    accessorKey: "addressDetail",
    header: "Address",
    cell: ({ row }) => {
      const detail = row.getValue("addressDetail") as string;
      // Show truncated content if it's too long
      return <div>{detail && detail.length > 50 ? detail.substring(0, 50) + "..." : detail || "—"}</div>;
    },
  },
  {
    accessorKey: "lat",
    header: "Latitude",
    cell: ({ row }) => {
      const lat = row.getValue("lat") as string;
      return <div>{lat}</div>;
    },
  },
  {
    accessorKey: "lng",
    header: "Longitude",
    cell: ({ row }) => {
      const lng = row.getValue("lng") as string;
      return <div>{lng}</div>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const address = row.original;
      const [copied, setCopied] = useState(false);
      const router = useRouter();
      const { mutate: deleteSavedAddress } = useDeleteSavedAddress();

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
        deleteSavedAddress(address.id);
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
                onClick={() => router.push(`/saved-address/${address.id}`)}
                className="flex gap-2 cursor-pointer"
              >
                  View
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.push(`/saved-address/edit/${address.id}`)}
                className="flex gap-2 cursor-pointer"
              >
                  Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => copyToClipboard(address.id)}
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
export const handleSavedAddressRowClick = (address: SavedAddress, router: any) => {
  router.push(`/saved-address/${address.id}`);
}; 