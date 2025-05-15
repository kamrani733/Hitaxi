'use client';

import ConversationDetails from '@/features/chat/conversation-details';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';

export default function ChatDetailPage() {
  const params = useParams();
  const conversationId = params.id as string;

  // Make sure we're not using the RSC cache
  useEffect(() => {
    // This forces the page to be client-side rendered
    document.title = `Chat - ${conversationId}`;
  }, [conversationId]);

  return (
    <div className="mx-auto w-[80%] py-10 px-6 flex flex-col gap-10 h-screen overflow-scroll no-scrollbar">
      <div className="flex-1 overflow-hidden">
        <ConversationDetails conversationId={conversationId} />
      </div>
    </div>
  );
}
