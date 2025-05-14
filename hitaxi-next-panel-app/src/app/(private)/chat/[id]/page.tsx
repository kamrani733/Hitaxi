"use client";

import ConversationDetails from "@/features/chat/conversation-details";
import { useParams } from "next/navigation";

export default function ChatDetailPage() {
  const params = useParams();
  const conversationId = params.id as string;

  return (
    <div className="mx-auto w-[80%] h-screen flex flex-col">
      <div className="flex-1 rounded-lg border shadow-sm flex flex-col overflow-hidden">
        <ConversationDetails conversationId={conversationId} />
      </div>
    </div>
  );
} 