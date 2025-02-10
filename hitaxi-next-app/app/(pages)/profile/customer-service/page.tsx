'use client';

import React, { useState, useEffect, useRef, ChangeEvent } from 'react';
import axios from 'axios';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { useGetUser } from '@/app/hooks/useUser';
import useStartConversation from '@/app/hooks/useStartConversation';
import { useSignalR, useDebounce } from '@/app/hooks/useSignalR';
import Navbar from '@/app/components/layout/navbar';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import ChatInput from '@/app/components/chat/chat-input';
import ChatMessages from '@/app/components/chat/chat-messages';
import { PendingConversationModal } from '@/app/components/chat/pending-conversations';
import { useMarkConversationAsRead } from '@/app/hooks/useMakeReadConversation';
import { useGetPendingConversation } from '@/app/hooks/useGetPendingConversation';
import { useAcceptConversation } from '@/app/hooks/useAcceptConversation';
import useGetConversations from '@/app/hooks/useGetAllTheConversations';

export default function ChatDetail() {
  // State variables
  const [messages, setMessages] = useState<any[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [conversationStatus, setConversationStatus] = useState<string>('Open');
  const [isConversationLoading, setIsConversationLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [pendingConversations, setPendingConversations] = useState<any[]>([]);
  const [dismissedConversations, setDismissedConversations] = useState<string[]>([]);

  // Customer service agent's ID from env and a default alternate receiver id.
  const customerServiceId = process.env.NEXT_PUBLIC_CUSTOMER_SERIVE_ID || '3312b8f8-3ea6-46a6-8aeb-c1e3b328d375';
  const alternateReceiverId = '2995993b-db4d-4ac3-b468-803da3d55888';
  // By default, use the customer service id as receiver
  const [receiverId, setReceiverId] = useState<string | null>(customerServiceId);

  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { User, isLoading: isUserLoading } = useGetUser();
  const { mutate: startConversation } = useStartConversation();
  const { mutate: markConversationAsRead } = useMarkConversationAsRead();
  const { mutate: getPendingConversation } = useGetPendingConversation();
  const { mutate: AcceptConversation } = useAcceptConversation();
  const { conversations, isLoading: isConversationsLoading } = useGetConversations();

  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);
  // Set your hub URL (fallback to localhost if not defined)
  const API_BASE_URL = process.env.NEXT_PUBLIC_HUB_URL || 'wss://localhost:7217/api/chatHub';

  // --- 1. Load all conversations, then load the open one (if any) ---
  // Update the fetchConversations function for regular users
  // Update the fetchConversations function for regular users
  const fetchConversations = async () => {
    try {
      const res = await axios.get('/api/chat/conversations');
      const conversations = res.data;

      const openConversation = conversations.find((c: any) => c.status === 'Open');

      if (openConversation) {
        setConversationId(openConversation.id);
        setConversationStatus('Open');
        loadMessages(openConversation.id);

        // Mark messages as read when opening conversation
        if (userId) {
          await axios.post(`/api/chat/mark-as-read/${openConversation.id}`);
          setMessages((prev) =>
            prev.map((msg) => ({
              ...msg,
              isRead: msg.type === 'incoming' ? true : msg.isRead,
            }))
          );
        }
      }
    } catch (error) {
      console.error('Error fetching conversations', error);
    }
  };
  // --- 2. Load messages for a given conversation ---

  // Add this effect for customer service pending conversations
  useEffect(() => {
    // eslint-disable-next-line no-undef
    let intervalId: NodeJS.Timeout;

    if (User?.id === customerServiceId && !isConnected) {
      const fetchPending = async () => {
        try {
          const res = await axios.get('/api/chat/pending-conversations');
          const filtered = res.data.filter((conv: any) => !dismissedConversations.includes(conv.id));
          setPendingConversations(filtered);
        } catch (error) {
          console.error('Error fetching pending conversations', error);
        }
      };
      if (!isConversationsLoading) fetchPending();
      intervalId = setInterval(fetchPending, 5000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [User, isConnected, dismissedConversations]);
  // Add handlers for accepting and dismissing conversations
  const handleAcceptConversation = async (conversationId: string) => {
    try {
      await axios.post(`/api/chat/accept-conversation/${conversationId}`);
      setConversationId(conversationId);
      setDismissedConversations((prev) => [...prev, conversationId]);
    } catch (error) {
      console.error('Error accepting conversation', error);
    }
  };
  // --- 3. Polling: every 5 seconds refresh messages (and conversation status) ---
  useEffect(() => {
    const intervalId = setInterval(async () => {
      if (conversationId && User) {
        try {
          const res = await axios.get(`/api/chat/conversations/${conversationId}`);
          const convData = res.data;
          const msgs = convData.messages.map((msg: any) => ({
            type: msg.SenderId === User.id ? 'outgoing' : 'incoming',
            content: msg.MessageContent,
            time: new Date(msg.SentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isRead: msg.IsRead,
          }));
          setMessages(msgs);
          setConversationStatus(convData.status === 0 ? 'Open' : 'Closed');
        } catch (error) {
          console.error('Error fetching messages:', error);
        }
      }
    }, 5000);

    return () => clearInterval(intervalId);
  }, [conversationId, User]);

  useEffect(() => {
    if (!isUserLoading && User) {
      setUserId(User.id);
      // If the logged in user is customer service, use an alternate receiver id.
      if (User.id === customerServiceId) {
        setReceiverId(alternateReceiverId);
      } else {
        // Otherwise, use the customer service id as the receiver.
        setReceiverId(customerServiceId);
      }
      fetchConversations();
    }
  }, [User, isUserLoading]);

  // --- 5. SignalR Connection Setup ---
  const { sendMessage } = useSignalR({
    connectionRef,
    userId: userId,
    receiverId: receiverId!, // receiverId is used on the SignalR level even if backend infers it
    conversationId: conversationId!,
    onMessageReceived: (senderId: string, text: string) => {
      // Append incoming messages if not sent by the current user
      if (senderId === User.id) return;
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
    setIsConnected,
  });

  //Web sockets connection
  useEffect(() => {
    if (!isUserLoading && !isConversationsLoading && User && conversations) {
      setUserId(User.id);

      // Determine receiverId based on user role
      const customerServiceId = process.env.NEXT_PUBLIC_CUSTOMER_SERVICE_ID || '3312b8f8-3ea6-46a6-8aeb-c1e3b328d375';
      const alternateReceiverId = '2995993b-db4d-4ac3-b468-803da3d55888';
      const receiverId = User.id === customerServiceId ? alternateReceiverId : customerServiceId;

      // Find an open conversation
      const openConversation = conversations.find((c: any) => c.status === 'Open');
      if (openConversation) {
        setConversationId(openConversation.id);
        setConversationStatus('Open');
        loadMessages(openConversation.id);

        // Mark messages as read
        markConversationAsRead(openConversation.id);
      }

      // Initialize SignalR connection
      const hubConnection = new HubConnectionBuilder()
        .withUrl(process.env.NEXT_PUBLIC_HUB_URL || 'wss://localhost:7217/api/chatHub', {
          accessTokenFactory: () => localStorage.getItem('token') || '',
        })
        .withAutomaticReconnect([0, 2000, 10000, 30000])
        .build();

      connectionRef.current = hubConnection;

      hubConnection.on('ReceiveMessage', (senderId, text) => {
        if (senderId !== User.id) {
          setMessages((prev) => [
            ...prev,
            {
              type: 'incoming',
              content: text,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              isRead: false,
            },
          ]);
        }
      });

      hubConnection.on('MessageRead', (convId, userWhoRead) => {
        if (convId === conversationId) {
          setMessages((prev) => prev.map((msg) => (msg.type === 'incoming' ? { ...msg, isRead: true } : msg)));
        }
      });

      hubConnection.on('ConversationClosed', (convId) => {
        if (convId === conversationId) {
          setConversationStatus('Closed');
        }
      });

      hubConnection.onclose((error) => {
        console.error('Connection closed:', error);
        setIsConnected(false);
      });

      const startConnection = async () => {
        try {
          await hubConnection.start();
          console.log('SignalR connection established');
          await hubConnection.invoke('JoinConversation', conversationId);
          setIsConnected(true);
        } catch (error) {
          console.error('Failed to establish connection:', error);
        }
      };

      startConnection();

      return () => {
        if (connectionRef.current) {
          connectionRef.current.off('ReceiveMessage');
          connectionRef.current.off('MessageRead');
          connectionRef.current.off('ConversationClosed');
          connectionRef.current = null;
        }
      };
    }
  }, [isUserLoading, isConversationsLoading, User, conversations]);

  // --- 6. Scroll to bottom when messages update ---
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- 7. Send Message Function (Disabled if conversation is closed) ---
  const sendMessageToReceiver = async () => {
    if (conversationStatus !== 'Open') {
      console.warn('Conversation is closed. Cannot send message.');
      return;
    }
    if (debouncedMessage.trim() && !isSending && userId && conversationId) {
      setIsSending(true);
      try {
        await sendMessage(userId, receiverId!, debouncedMessage);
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
      } finally {
        setIsSending(false);
      }
    }
  };
  const handleDismissConversation = (conversationId: string) => {
    setDismissedConversations((prev) => [...prev, conversationId]);
    setPendingConversations((prev) => prev.filter((c) => c.id !== conversationId));
  };
  return (
    <>
      <Navbar
        title="Customer Service"
        hasChildNode={true}
        searchEnable={false}
        moreOptionEnable={true}
        callEnable={true}
      />
      {User?.id === customerServiceId &&
        pendingConversations.map((conv) => (
          <PendingConversationModal
            key={conv.id}
            conversation={conv}
            onAccept={handleAcceptConversation}
            onDismiss={handleDismissConversation}
          />
        ))}
      <div className="flex flex-col h-screen">
        <div className="flex w-auto justify-center">
          <TopStatusBar status="Today" />
        </div>
        <ChatMessages messages={messages} messagesEndRef={messagesEndRef} />
        <ChatInput
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          sendMessage={sendMessageToReceiver}
          handleImageUpload={(e: ChangeEvent<HTMLInputElement>) => {
            // Implement image upload handler as needed.
          }}
          disabled={conversationStatus !== 'Open'}
        />
      </div>
    </>
  );
}
