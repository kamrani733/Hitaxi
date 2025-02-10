// src/components/chat/CustomerServiceChat.tsx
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
import { PendingConversationModal } from './pending-conversations';

const CustomerServiceChat = () => {
  const { User, isLoading: isUserLoading } = useGetUser();
  const alternateReceiverId = '2995993b-db4d-4ac3-b468-803da3d55888';
  const [newMessage, setNewMessage] = useState('');
  const [pendingConversations, setPendingConversations] = useState<any[]>([]);
  const [dismissedConversations, setDismissedConversations] = useState<string[]>([]);
  const debouncedMessage = useDebounce(newMessage, 300);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Poll for pending conversations every 5 seconds.
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    const fetchPending = async () => {
      try {
        const pending = await getPendingConversations();
        const filtered = pending.filter((conv: any) => !dismissedConversations.includes(conv.id));
        setPendingConversations(filtered);
      } catch (error) {
        console.error('Error fetching pending conversations', error);
      }
    };

    if (!isUserLoading && User) {
      fetchPending();
      intervalId = setInterval(fetchPending, 5000);
    }
    return () => clearInterval(intervalId);
  }, [User, isUserLoading, dismissedConversations]);

  // SignalR connection: note that for customer service the receiver is set to an alternate ID.
  const { sendMessage } = useSignalR({
    userId: User?.id || '',
    receiverId: alternateReceiverId,
    conversationId: conversationId || '',
    onMessageReceived: (senderId: string, text: string) => {
      if (senderId !== User?.id)
        setMessages((prev) => [
          ...prev,
          {
            type: 'incoming',
            content: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isRead: false,
          },
        ]);
    },
  });

  // Scroll to bottom when messages update.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessageHandler = async () => {
    if (conversationStatus !== 'Open') return;
    if (debouncedMessage.trim()) {
      try {
        await sendMessage(User?.id || '', alternateReceiverId, debouncedMessage);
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

  // Handler for accepting a pending conversation.
  const handleAcceptConversation = async (convId: string) => {
    try {
      await acceptConversation(convId);
      // Optionally, set this conversation as the active one and mark as read.
      markConversationAsRead(convId);
      // Remove it from pending list.
      setDismissedConversations((prev) => [...prev, convId]);
    } catch (error) {
      console.error('Error accepting conversation', error);
    }
  };

  // Handler for dismissing a pending conversation.
  const handleDismissConversation = (convId: string) => {
    setDismissedConversations((prev) => [...prev, convId]);
    setPendingConversations((prev) => prev.filter((conv) => conv.id !== convId));
  };

  if (isUserLoading) return <div>Loading chat...</div>;

  return (
    <>
      {pendingConversations.map((conv) => (
        <PendingConversationModal
          key={conv.id}
          conversation={conv}
          onAccept={handleAcceptConversation}
          onDismiss={handleDismissConversation}
        />
      ))}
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

export default CustomerServiceChat;
