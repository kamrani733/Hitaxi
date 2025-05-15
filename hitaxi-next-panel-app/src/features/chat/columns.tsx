"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ChatConversation, ChatCategory } from "@/core/types/chat";
import { format } from "date-fns";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDeleteConversation } from "@/core/services/hook/chat/useDeleteConversation";

export const handleChatRowClick = (row: ChatConversation, router: ReturnType<typeof useRouter>) => {
  router.push(`/chat/${row.id}`);
};

export const formatDate = (dateStr: string | undefined) => {
  if (!dateStr) return "";
  
  try {
    const date = new Date(dateStr);
    // Check if date is valid
    if (isNaN(date.getTime())) return "";
    return format(date, "MMM dd, yyyy HH:mm");
  } catch (error) {
    console.error("Error formatting date:", error);
    return "";
  }
};

export const ConversationColumns: ColumnDef<ChatConversation>[] = [
  {
    accessorKey: "participants",
    header: "Participants",
    cell: ({ row }) => {
      const conversation = row.original;
      const router = useRouter();
      
      return (
        <div className="flex gap-2 space-y-2">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => router.push(`/users/${conversation.participant1.userName}`)}
          >
            <div className="relative flex h-8 w-8 rounded-full overflow-hidden">
              {conversation.participant1.profileImageUrl ? (
                <Image
                  src={conversation.participant1.profileImageUrl}
                  alt={conversation.participant1.fullName}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                  {conversation.participant1.fullName?.charAt(0) || "U"}
                </div>
              )}
            </div>
            <span className="font-medium">{conversation.participant1.fullName}</span>
          </div>
          
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => router.push(`/users/${conversation.participant2.userName}`)}
          >
            <div className="relative h-8 w-8 rounded-full overflow-hidden">
              {conversation.participant2.profileImageUrl ? (
                <Image
                  src={conversation.participant2.profileImageUrl}
                  alt={conversation.participant2.fullName}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gray-200 flex items-center justify-center">
                  {conversation.participant2.fullName?.charAt(0) || "U"}
                </div>
              )}
            </div>
            <span className="font-medium">{conversation.participant2.fullName}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "lastMessage",
    header: "Last Message",
    cell: ({ row }) => {
      const lastMessage = row.original.lastMessage;
      return (
        <div className="max-w-md truncate">
          {lastMessage}
        </div>
      );
    },
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => {
      const category = row.original.category;
      return (
        <Badge variant={category === ChatCategory.CustomerService ? "success" : "info"}>
          {category === ChatCategory.CustomerService ? "Customer Service" : "Trip Related"}
        </Badge>
      );
    },
  },
  {
    accessorKey: "updatedAt",
    header: "Last Updated",
    cell: ({ row }) => {
      return (
        <div className="text-sm">
          {formatDate(row.original.updatedAt)}
        </div>
      );
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const conversation = row.original;
      const { mutate: deleteConversation, isPending } = useDeleteConversation();

      return (
        <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => deleteConversation(conversation.id)}
            disabled={isPending}
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      );
    },
  },
]; 