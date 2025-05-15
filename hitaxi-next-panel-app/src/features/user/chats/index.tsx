"use client";

import React, { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import ConversationTable from "@/features/chat/conversation-table";
import ConversationDetails from "@/features/chat/conversation-details";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const UserChats = () => {
  const { id } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const conversationId = searchParams.get("conversationId");
  const [searchTerm, setSearchTerm] = useState("");
  const userId = typeof id === "string" ? id : "";

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  // If a specific conversation is selected, show its details
  if (conversationId) {
    return (
      <div className="container mx-auto py-6">
        <Card className="border shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2 mb-2">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => router.push(`/users/${userId}/chats`)}
                className="mr-1"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <CardTitle className="text-xl flex items-center gap-2">
                  Conversation Details
                  <Badge variant="outline" className="ml-2">User: {userId}</Badge>
                </CardTitle>
                <CardDescription>
                  View conversation details
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ConversationDetails 
              conversationId={conversationId} 
              backUrl={`/users/${userId}/chats`}
            />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6">
      <Card className="border shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2 mb-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => router.back()}
              className="mr-1"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <CardTitle className="text-xl flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                User Conversations
              </CardTitle>
              <CardDescription>
                View all chat conversations for this user
              </CardDescription>
            </div>
          </div>
          
          <div className="flex w-full max-w-sm items-center space-x-2 mb-2">
            <Input
              type="text"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="h-9"
            />
          </div>
        </CardHeader>
        <CardContent>
          <ConversationTable 
            searchTerm={searchTerm} 
            userId={userId} 
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default UserChats;
