"use client";

import ConversationDetails from "@/features/chat/conversation-details";
import { useParams } from "next/navigation";
import { useEffect } from "react";

export default function ChatDetailPage() {
  const params = useParams();
  const conversationId = params.id as string;

  // Make sure we're not using the RSC cache
  useEffect(() => {
    // This forces the page to be client-side rendered
    document.title = `Chat - ${conversationId}`;
  }, [conversationId]);

  return (
    <div className="mx-auto w-[80%] h-screen flex flex-col">
      <div className="flex-1 rounded-lg border shadow-sm flex flex-col overflow-hidden">
        <ConversationDetails conversationId={conversationId} />
      </div>
    </div>
  );
} 