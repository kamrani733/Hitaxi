// src/components/chat/UserChat.tsx
'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useGetUser } from '@/app/hooks/useUser';
import useStartConversation from '@/app/hooks/useStartConversation';
import { useSignalR, useDebounce } from '@/app/hooks/useSignalR';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import Navbar from '@/app/components/layout/navbar';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import useGetConversation from '@/app/hooks/useGetConversation';
import ChatInput from '@/app/components/chat/chat-input';
import ChatMessages from '@/app/components/chat/chat-messages';

const UserChat = () => {
  const { User, isLoading: isUserLoading } = useGetUser();
  const customerServiceId = process.env.NEXT_PUBLIC_CUSTOMER_SERVICE_ID || '3312b8f8-3ea6-46a6-8aeb-c1e3b328d375';
  const [messages, setMessages] = useState<any[]>([]);

  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom whenever messages update.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessageHandler = async () => {
    if (conversationStatus !== 'Open') return;
    if (debouncedMessage.trim()) {
      try {
        await sendMessage(User?.id || '', customerServiceId, debouncedMessage);
        setMessages((prev) => [
          ...prev,
          {
            type: 'outgoing',
            content: debouncedMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isRead: false,
          },
        ]);
        setNewMessage('');
      } catch (error) {
        console.error('Error sending message:', error);
      }
    }
  };

  if (isUserLoading) return <div>Loading chat...</div>;

  return (
    <>
      <div className="flex flex-col h-screen">
        <TopStatusBar status="Today" />
        <ChatMessages messages={messages} messagesEndRef={messagesEndRef} />
        <ChatInput
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          sendMessage={sendMessageHandler}
          handleImageUpload={() => {}}
          disabled={conversationStatus !== 'Open'}
        />
      </div>
    </>
  );
};

export default UserChat;
