'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import useStartConversation from '@/app/core/services/hooks/coversation/useStartConversation';
import { useSignalR, useDebounce } from '@/app/hooks/useSignalR';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import Navbar from '@/app/components/layout/navbar';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import useGetConversation from '@/app/core/services/hooks/notification/useGetConversation';
import ChatInput from './chat-input';
import ChatMessages from './chat-messages';
import useGetConversations from '@/app/core/services/hooks/coversation/useGetAllTheConversations';
import { Message } from '@/app/core/types/message.type';

export default function UserChat(userId: string, receiverId: string) {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [conversationStatus, setConversationStatus] = useState<number | null>(null);
  const [isConversationLoading, setIsConversationLoading] = useState(false);
  const { mutate: startConversation } = useStartConversation();
  const { mutate: getConversation } = useGetConversation();
  const { conversations, invalidateConversations } = useGetConversations();
  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);
  const messagesLoadedRef = useRef(false);
  const inactivityTimerRef = useRef<any>(null); // Timer for inactivity

  const handleReceivedMessage = useCallback(
    (senderId: string, text: string) => {
      if (senderId === userId) return;
      setMessages((prev) => [
        ...prev,
        {
          type: 'incoming',
          content: text,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    },
    [userId]
  );

  const { sendMessage } = useSignalR({
    connectionRef,
    userId: userId,
    receiverId: receiverId!,
    conversationId: conversationId!,
    onMessageReceived: handleReceivedMessage,
    setIsConnected,
  });

  const handleConnectionClose = useCallback(() => {
    setIsConnected(false);
    if (connectionRef.current) {
      connectionRef.current.off('ReceiveMessage');
      connectionRef.current = null;
    }
    setMessages([]);
    setConversationId(null);
    setConversationStatus(null);
    messagesLoadedRef.current = false;
    invalidateConversations();
    console.log('WebSocket connection closed and state reset');
  }, []);

  // Establish connection or reuse the existing one
  useEffect(() => {
    if (conversationId && (conversationStatus === 0 || conversationStatus === 1)) {
      if (!connectionRef.current) {
        const hubConnection = new HubConnectionBuilder()
          .withUrl(process.env.NEXT_PUBLIC_HUB_URL || 'https://localhost:7217/api/chatHub', {
            accessTokenFactory: () => localStorage.getItem('token') || '',
          })
          .withAutomaticReconnect([0, 2000, 10000, 30000])
          .build();

        hubConnection.on('ReceiveMessage', (senderId, text) => {
          if (senderId !== userId) {
            handleReceivedMessage(senderId, text);
          }
        });

        hubConnection.onclose((error) => {
          console.error('Connection closed:', error);
          setIsConnected(false);
          handleConnectionClose();
        });

        const startConnection = async () => {
          try {
            await hubConnection.start();
            console.log('WebSocket connection established');
            await hubConnection.invoke('JoinConversation', conversationId);
            setIsConnected(true);
          } catch (error) {
            console.error('Failed to establish connection:', error);
          }
        };

        startConnection();
        connectionRef.current = hubConnection;
      }
    }

    return () => {
      if (connectionRef.current) {
        connectionRef.current.off('ReceiveMessage');
        connectionRef.current = null;
        handleConnectionClose();
      }
    };
  }, [conversationStatus, conversationId, userId, handleConnectionClose, handleReceivedMessage]);

  // Start or continue a conversation
  useEffect(() => {
    if (conversations?.data && conversations.data.length > 0) {
      const activeConv = conversations.data.find((conv: any) => conv.status === 0);
      const pendingConv = conversations.data.find((conv: any) => conv.status === 2);

      if (activeConv) {
        setConversationId(activeConv.id);
        setConversationStatus(activeConv.status);
      } else if (pendingConv) {
        setConversationId(pendingConv.id);
        setConversationStatus(pendingConv.status);
      } else {
        setConversationId(null);
        setConversationStatus(null);
      }
    }
  }, [conversations]);

  // Fetch messages when the conversation is loaded or after status changes
  useEffect(() => {
    if (conversationId) {
      const fetchConversation = async () => {
        getConversation(conversationId, {
          onSuccess: (response) => {
            const status = response.data?.status;
            if (status === 1 && conversationStatus !== 1) {
              setConversationStatus(1);
            }
            if (status === 0 && conversationStatus !== 0) {
              setConversationStatus(0);
            }
            if (!messagesLoadedRef.current && response.data?.messages) {
              const formattedMessages = response.data.messages.map((msg: Message) => ({
                type: msg.senderId === userId ? 'outgoing' : 'incoming',
                content: msg.messageContent,
                time: new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              }));
              setMessages(formattedMessages);
              messagesLoadedRef.current = true;
            }
          },
          onError: (error) => {
            console.error('Error fetching conversation:', error);
          },
        });
      };
      fetchConversation();
    }
  }, [conversationId, getConversation, conversationStatus, userId]);

  // --- Start a New Conversation with the Initial Message ---
  const startNewConversationWithMessage = (initialMessage: string) => {
    setIsConversationLoading(true);
    setConversationStatus(2); // Immediately set status to pending

    startConversation(
      {
        senderId: userId,
        receiverId: receiverId,
        text: initialMessage,
      },
      {
        onSuccess: (data: any) => {
          const newConvId = data?.conversationId;
          if (newConvId) {
            setConversationId(newConvId);
            setMessages([
              {
                type: 'outgoing',
                content: initialMessage,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ]);
            setNewMessage('');
            messagesLoadedRef.current = true;
          }
          setIsConversationLoading(false);
          invalidateConversations();
        },
        onError: (error: any) => {
          console.error('Failed to start conversation:', error);
          setIsConversationLoading(false);
        },
      }
    );
  };
  // Set inactivity timeout to close the hub if no activity for 5 minutes
  useEffect(() => {
    if (connectionRef.current) {
      inactivityTimerRef.current = setTimeout(
        () => {
          if (isConnected) {
            console.log('User inactive for 5 minutes, closing hub');
            connectionRef.current?.stop(); // Close hub but keep connection alive
          }
        },
        5 * 60 * 1000
      ); // 5 minutes
    }

    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [isConnected]);

  const sendMessageToReceiver = async () => {
    if (!debouncedMessage.trim() || isSending || !userId) return;
    if (isConversationLoading) return;
    if (!conversationId && conversationStatus !== 0) {
      if (conversationStatus === 2) {
        setMessages((prev) => [
          ...prev,
          {
            type: 'outgoing',
            content: debouncedMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setNewMessage('');
        return;
      } else {
        startNewConversationWithMessage(debouncedMessage);
      }
      return;
    }
    if (!isConnected) {
      console.error('Not connected to the chat server.');
      return;
    }
    setIsSending(true);
    try {
      await sendMessage(userId, receiverId!, debouncedMessage);
      setMessages((prev) => [
        ...prev,
        {
          type: 'outgoing',
          content: debouncedMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsSending(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <>
      <Navbar
        title="Customer Service"
        hasChildNode={true}
        searchEnable={false}
        moreOptionEnable={true}
        callEnable={true}
      />
      <div className="flex flex-col h-screen">
        <div className="flex w-auto justify-center">
          <TopStatusBar status="Today" />
        </div>
        <ChatMessages messages={messages} messagesEndRef={messagesEndRef} />
        <ChatInput
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          sendMessage={sendMessageToReceiver}
          handleImageUpload={() => {}}
          isSending={isSending}
        />
      </div>
    </>
  );
}
