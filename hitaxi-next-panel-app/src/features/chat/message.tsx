"use client";

import { ChatMessage } from "@/core/types/chat";
import { formatDate } from "./columns";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface MessageProps {
  message: ChatMessage;
  isCurrentUser: boolean;
  senderName: string;
  senderImage?: string;
}

export function Message({ message, isCurrentUser, senderName, senderImage }: MessageProps) {
  return (
    <div
      className={cn(
        "flex w-max max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm",
        isCurrentUser
          ? "ml-auto bg-primary text-primary-foreground"
          : "bg-muted"
      )}
    >
      <div className="flex items-center gap-2">
        {!isCurrentUser && (
          <div className="relative h-6 w-6 rounded-full overflow-hidden">
            {senderImage ? (
              <Image
                src={senderImage}
                alt={senderName}
                fill
                className="object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gray-200 flex items-center justify-center text-xs">
                {senderName.charAt(0)}
              </div>
            )}
          </div>
        )}
        <span className="text-xs font-medium">{senderName}</span>
      </div>
      <p>{message.content}</p>
      <div className={cn(
        "flex items-center gap-1 text-xs",
        isCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground"
      )}>
        <time dateTime={message.createdAt}>{formatDate(message.createdAt)}</time>
      </div>
    </div>
  );
} 