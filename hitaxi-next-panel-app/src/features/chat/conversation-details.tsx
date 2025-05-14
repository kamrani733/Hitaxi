"use client";

import { useEffect, useRef } from "react";
import useGetConversationDetails from "@/core/services/hook/chat/useGetConversationDetails";
import { Message } from "./message";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { ChatCategory, ChatParticipant, ChatMessage } from "@/core/types/chat";
import { ArrowLeft, MessageCircle, User, Calendar } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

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
}

export default function ConversationDetails({ conversationId }: ConversationDetailsProps) {
  const { 
    conversation, 
    messages, 
    isLoading, 
    isError, 
    error 
  } = useGetConversationDetails(conversationId);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Scroll to bottom of messages on load and when messages change
  useEffect(() => {
    if (messagesEndRef.current && !isLoading) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  if (isError) {
    return (
      <div className="p-4 text-red-600 bg-red-50 rounded-md mt-4 max-w-6xl mx-auto">
        Error loading conversation: {error?.message || "Unknown error"}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto mt-6 bg-background shadow-sm rounded-lg border overflow-hidden">
        <div className="border-b p-4 flex items-center gap-2">
          <Button variant="ghost" size="icon" disabled className="mr-2">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Skeleton className="h-6 w-[250px]" />
        </div>
        
        <div className="grid grid-cols-4 h-[calc(100vh-12rem)]">
          {/* Sidebar skeleton */}
          <div className="border-r h-full p-4">
            <Skeleton className="h-16 w-full rounded-md mb-4" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
          
          {/* Messages skeleton */}
          <div className="col-span-3 p-6 space-y-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={`skeleton-${i}`} className={`flex ${i % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                <Skeleton className={`h-20 w-[60%] rounded-lg`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!conversation) {
    return <div className="max-w-6xl mx-auto p-6 bg-background shadow-sm rounded-lg mt-6">Conversation not found</div>;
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

  return (
    <div className="max-w-6xl mx-auto mt-6 bg-background shadow-sm rounded-lg border overflow-hidden">
      {/* Header */}
      <div className="border-b p-4 flex items-center justify-between bg-slate-50">
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => router.push('/chat')}
            className="mr-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold">Conversation Details</h1>
        </div>
        
        <Badge key="category-badge" variant={conversation.category === ChatCategory.CustomerService ? "outline" : "default"} className="px-3 py-1">
          {conversation.category === ChatCategory.CustomerService ? "Customer Service" : "Trip"}
        </Badge>
      </div>

      {/* Main content - sidebar and messages */}
      <div className="grid grid-cols-4 h-[calc(100vh-12rem)]">
        {/* Sidebar with conversation information */}
        <div className="border-r h-full overflow-y-auto p-4 bg-slate-50/50">
          <div className="space-y-6">
            {/* Participant 1 */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-slate-500 flex items-center gap-1">
                <User className="h-4 w-4" /> Participant 1
              </h3>
              <div className="flex items-center gap-2">
                <div className="relative h-10 w-10 rounded-full overflow-hidden border bg-white">
                  {participant1.image ? (
                    <Image
                      src={participant1.image}
                      alt={participant1.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-slate-200 flex items-center justify-center">
                      {participant1.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-medium">{participant1.name}</h4>
                  <p className="text-xs text-slate-500">{participant1.id}</p>
                </div>
              </div>
            </div>
            
            {/* Participant 2 */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-slate-500 flex items-center gap-1">
                <User className="h-4 w-4" /> Participant 2
              </h3>
              <div className="flex items-center gap-2">
                <div className="relative h-10 w-10 rounded-full overflow-hidden border bg-white">
                  {participant2.image ? (
                    <Image
                      src={participant2.image}
                      alt={participant2.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-slate-200 flex items-center justify-center">
                      {participant2.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-medium">{participant2.name}</h4>
                  <p className="text-xs text-slate-500">{participant2.id}</p>
                </div>
              </div>
            </div>
            
            {/* Date information */}
            {formattedUpdatedAt && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-slate-500 flex items-center gap-1">
                  <Calendar className="h-4 w-4" /> Last Updated
                </h3>
                <p className="text-sm">{formattedUpdatedAt}</p>
              </div>
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="col-span-3 overflow-y-auto p-6 space-y-4">
          {validMessages.length === 0 ? (
            <div key="empty-messages" className="flex items-center justify-center h-full">
              <div className="text-center text-muted-foreground">
                <MessageCircle className="mx-auto h-12 w-12 mb-4" />
                <p>No messages yet</p>
              </div>
            </div>
          ) : (
            validMessages.map((message, index) => {
              if (!message) return null;
              const isFromParticipant1 = message.senderId === participant1.id;
              return (
                <Message
                  key={getMessageKey(message, index)}
                  message={message}
                  isCurrentUser={isFromParticipant1}
                  senderName={isFromParticipant1 ? participant1.name : participant2.name}
                  senderImage={isFromParticipant1 ? participant1.image : participant2.image}
                />
              );
            })
          )}
          <div ref={messagesEndRef} key="messages-end" />
        </div>
      </div>
    </div>
  );
} 