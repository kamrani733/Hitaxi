"use client";

import { useEffect, useRef } from "react";
import useGetConversationDetails from "@/core/services/hook/chat/useGetConversationDetails";
import { Message } from "./message";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { ChatCategory, ChatParticipant, ChatMessage } from "@/core/types/chat";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

// Safe date formatter that won't crash on invalid dates
const safeFormatDate = (dateString: string | undefined): string => {
  if (!dateString) return "";
  
  try {
    const date = new Date(dateString);
    // Check if date is valid
    if (isNaN(date.getTime())) return "";
    return format(date, "MMM dd, yyyy");
  } catch (error) {
    console.error("Error formatting date:", error);
    return "";
  }
};

interface ConversationDetailsProps {
  conversationId: string;
  backUrl?: string;
}

export default function ConversationDetails({ conversationId, backUrl }: ConversationDetailsProps) {
  const { 
    conversation, 
    messages, 
    isLoading, 
    isError, 
    error 
  } = useGetConversationDetails(conversationId);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const isUserContext = pathname.includes('/users/');

  const handleBackClick = () => {
    if (backUrl) {
      router.push(backUrl);
    } else if (isUserContext) {
      // If we're in the user context, just remove the conversationId parameter
      router.push(pathname);
    } else {
      // Default: go back to the chat list
      router.push('/chat');
    }
  };

  // Scroll to bottom of messages on load and when messages change
  useEffect(() => {
    if (messagesEndRef.current && !isLoading) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  if (isError) {
    return (
      <div className="p-4 text-red-600 bg-red-50 rounded-md mt-4">
        Error loading conversation: {error?.message || "Unknown error"}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 p-4">
        <div className="flex items-center gap-2">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[200px]" />
            <Skeleton className="h-4 w-[150px]" />
          </div>
        </div>
        
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={`skeleton-${i}`} className={`flex ${i % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
              <Skeleton className={`h-20 w-[70%] rounded-lg`} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!conversation) {
    return <div>Conversation not found</div>;
  }

  const formatParticipantInfo = (participant: ChatParticipant) => {
    return {
      id: participant.userName,
      name: participant.fullName || participant.userName,
      image: participant.profileImageUrl
    };
  };

  const participant1 = formatParticipantInfo(conversation.participant1);
  const participant2 = formatParticipantInfo(conversation.participant2);
  
  // Generate a unique key for messages without an ID
  const getMessageKey = (message: ChatMessage, index: number): string => {
    return message.id || `message-${index}-${message.senderId}-${message.createdAt}`;
  };

  // Filter out any invalid messages
  const validMessages = messages.filter(Boolean);
  
  // Format the updatedAt date safely
  const formattedUpdatedAt = conversation.updatedAt ? safeFormatDate(conversation.updatedAt) : null;

  // Function to group consecutive messages from the same sender
  const shouldShowSenderInfo = (currentIndex: number): boolean => {
    if (currentIndex === 0) return true;
    
    const currentMessage = validMessages[currentIndex];
    const previousMessage = validMessages[currentIndex - 1];
    
    return currentMessage.senderId !== previousMessage.senderId;
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] border rounded-lg shadow-sm overflow-hidden">
      {/* Header */}
      <div className="border-b py-3 px-4 flex items-center gap-4 bg-background shadow-sm">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleBackClick}
          className="mr-1"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 rounded-full overflow-hidden border-2 border-primary/10">
            {participant2.image ? (
              <Image
                key="participant2-image"
                src={participant2.image}
                alt={participant2.name}
                fill
                className="object-cover"
                style={{ pointerEvents: 'none' }}
              />
            ) : (
              <div key="participant2-placeholder" className="h-full w-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                {participant2.name.charAt(0)}
              </div>
            )}
          </div>
          <div style={{ pointerEvents: 'none' }}>
            <div className="font-medium text-sm">{participant2.name}</div>
            <div className="flex items-center gap-2 mt-1">
              <Badge key="category-badge" 
                variant={conversation.category === ChatCategory.CustomerService ? "success" : "info"}
                className="text-xs py-0 px-1.5"
              >
                {conversation.category === ChatCategory.CustomerService ? "Customer Service" : "Trip Related"}
              </Badge>
              {formattedUpdatedAt && (
                <span key="update-date" className="text-[10px] text-muted-foreground">
                  {formattedUpdatedAt}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-secondary/5"
        style={{
          backgroundImage: "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.01) 1px, transparent 1px)",
          backgroundSize: "20px 20px"
        }}
      >
        {validMessages.length === 0 ? (
          <div key="empty-messages" className="flex items-center justify-center h-full">
            <div className="text-center text-muted-foreground bg-background/80 p-8 rounded-lg shadow-sm">
              <MessageCircle className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No messages yet</p>
            </div>
          </div>
        ) : (
          validMessages.map((message, index) => {
            if (!message) return null;
            const isFromParticipant1 = message.senderId === participant1.id;
            
            // Check if we should display sender info (first message or different sender than previous)
            const showSenderInfo = !isFromParticipant1 && shouldShowSenderInfo(index);
            
            return (
              <Message
                key={getMessageKey(message, index)}
                message={message}
                isCurrentUser={isFromParticipant1}
                senderName={isFromParticipant1 ? participant1.name : participant2.name}
                senderImage={showSenderInfo ? (isFromParticipant1 ? participant1.image : participant2.image) : undefined}
              />
            );
          })
        )}
        <div ref={messagesEndRef} key="messages-end" className="h-1" />
      </div>
    </div>
  );
} 