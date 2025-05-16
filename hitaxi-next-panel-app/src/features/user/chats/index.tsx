"use client";

import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import ConversationTable from "@/features/chat/conversation-table";
import ConversationDetails from "@/features/chat/conversation-details";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import useGetUser from "@/core/services/hook/user/useGetUser";

const UserChats = () => {
  const { id: username } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const conversationId = searchParams.get("conversationId");
  const [searchTerm, setSearchTerm] = useState("");
  const userId = typeof username === "string" ? username : "";
  const { user, isLoading } = useGetUser({ userId });
  const [userName, setUserName] = useState(userId);

  useEffect(() => {
    if (user?.fullName) {
      setUserName(user.fullName);
    }
  }, [user]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  if (conversationId) {
    return (
      <div className="container mx-auto py-6">
        <Card className="border shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-2 mb-2">
              <div>
                <CardTitle className="text-xl flex items-center gap-2">
                  Conversation Details
                  <Badge variant="outline" className="ml-2">{userName}</Badge>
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
              backUrl={`/users/${username}/chats`}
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
            <div>
              <CardTitle className="text-xl flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                User Conversations
                {user && <Badge variant="outline" className="ml-2">{userName}</Badge>}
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
