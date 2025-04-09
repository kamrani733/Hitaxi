'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import useStartConversation from '@/app/core/services/hooks/coversation/useStartConversation';
import { useSignalR, useDebounce } from '@/app/hooks/useSignalR';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import Navbar from '@/app/components/layout/navbar';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import ChatInput from '../../inbox/chat/chat-input';
import ChatMessages from '../../inbox/chat/chat-messages';
import { Message } from '@/app/core/types/message.type';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import useGetConversation from '@/app/core/services/hooks/coversation/useGetConversation';
import useGetCustomerConversations from '@/app/core/services/hooks/coversation/useGetCustomerConversations';
import { removeItem } from '@/app/core/utils/storage.service';
import { stat } from 'fs';

export default function UserChat() {
  // --- UI State ---
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const queryClient = useQueryClient();

  // --- Conversation State ---
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [conversationStatus, setConversationStatus] = useState<number | null>(null);
  const [isConversationLoading, setIsConversationLoading] = useState(false);
  const CUSTOMER_SERVICE_ID = process.env.NEXT_PUBLIC_CUSTOMER_SERIVE_ID || 'c3927749-1e41-4bcf-adba-6259f34d9286';

  // --- User and Receiver IDs ---
  const [userId, setUserId] = useState<string | null>(null);
  const [receiverId, setReceiverId] = useState<string | null>(null);
  const [isToastShown, setIsToastShown] = useState<boolean>(false);

  // --- API Hooks ---
  const { User, isLoading: isUserLoading } = useGetUser();
  const { mutate: startConversation } = useStartConversation();
  const { mutate: getConversation } = useGetConversation();
  const { customerConversations, invalidateConversations } = useGetCustomerConversations();

  // --- SignalR Connection State ---
  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);

  // --- Ref to avoid reloading messages repeatedly ---
  const messagesLoadedRef = useRef(false);

  // --- SignalR: Handle Incoming Messages ---
  const handleReceivedMessage = useCallback(
    (senderId: string, text: string) => {
      if (senderId === User?.id) return;
      setMessages((prev) => [
        ...prev,
        {
          type: 'incoming',
          content: text,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    },
    [User]
  );

  // --- Use SignalR for Outgoing Messaging ---
  const { sendMessage } = useSignalR({
    connectionRef,
    userId: User?.id!,
    receiverId: receiverId!,
    conversationId: conversationId!,
    onMessageReceived: handleReceivedMessage,
    setIsConnected,
  });

  // --- Initialize User and Receiver IDs ---
  useEffect(() => {
    if (!isUserLoading && User) {
      setUserId(User.id);
      if (CUSTOMER_SERVICE_ID !== User.id) {
        setReceiverId(CUSTOMER_SERVICE_ID);
      }
    }
  }, [CUSTOMER_SERVICE_ID, User, isUserLoading]);

  // --- Function to Reset Connection and Conversation State ---
  const handleConnectionClose = useCallback(() => {
    setIsConnected(false);
    if (connectionRef.current) {
      connectionRef.current.off('ReceiveMessage');
      connectionRef.current = null;
    }

    // Reset all chat-related state
    setMessages([]);
    setConversationId(null);
    setConversationStatus(null);
    messagesLoadedRef.current = false;
    // Refetch all conversations after closing
    invalidateConversations();
    console.log('WebSocket connection closed and state reset');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- Set Active or Pending Conversation Based on the Conversations List ---
  useEffect(() => {
    if (customerConversations?.data && customerConversations.data.length > 0) {
      const activeConv = customerConversations.data.find((conv: any) => conv.status === 0);
      const pendingConv = customerConversations.data.find((conv: any) => conv.status === 2);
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
  }, [customerConversations, connectionRef.current?.state]);

  // Poll Conversation for Status Updates and Load Messages Once
  useEffect(() => {
    if (conversationId) {
      const pollConversation = () => {
        getConversation(conversationId, {
          onSuccess: (response) => {
            const status = response.data?.status;

            if (status === 1 && conversationStatus !== 1) {
              // Conversation closed
              if (!isToastShown) {
                if (conversationStatus === 2 && conversationId) {
                  toast.error('Customer service is not available. Please try again later.');
                } else {
                  setMessages([]);
                  setConversationId(null);
                  toast.error('Conversation closed. Please start a new conversation.');
                }
                setIsToastShown(true); // Prevent multiple toasts
              }
              setConversationStatus(1); // Immediately set status to closed
              return;
            }

            if (status == 0 && conversationStatus == 2) {
              // Customer service joined
              toast.success('Customer service has joined the conversation!');
              setIsToastShown(true); // Prevent multiple toasts
              setConversationStatus(0); // Immediately set status to active

              if (!messagesLoadedRef.current && messages) {
                const formattedMessages = messages.map((msg: Message) => ({
                  type: msg.senderId === User?.id ? 'outgoing' : 'incoming',
                  content: msg.content,
                  time: new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                }));
                setMessages(formattedMessages);
                messagesLoadedRef.current = true;
              }
            }

            if (!messagesLoadedRef.current && response.data?.messages) {
              const formattedMessages = response.data.messages.map((msg: Message) => ({
                type: msg.senderId === User?.id ? 'outgoing' : 'incoming',
                content: msg.content,
                time: new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              }));
              setMessages(formattedMessages);
              messagesLoadedRef.current = true;
            }
          },
          onError: (error: any) => {
            console.error('Error polling conversation:', error);
          },
        });
      };

      pollConversation();
      const intervalId = setInterval(pollConversation, 5000);
      return () => clearInterval(intervalId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversationId, getConversation, User, conversationStatus, isToastShown]);

  // --- Establish WebSocket Connection When Conversation Is Active ---
  useEffect(() => {
    if (!isUserLoading && User && conversationId && (conversationStatus === 0 || conversationStatus === 1)) {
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
  }, [conversationStatus, handleReceivedMessage, User, isUserLoading, conversationId, userId, handleConnectionClose]);

  // --- Start a New Conversation with the Initial Message ---
  const startNewConversationWithMessage = (initialMessage: string) => {
    if (!User) return;

    setIsConversationLoading(true);
    setConversationStatus(2); // Immediately set status to pending
    startConversation(
      {
        senderId: User.id,
        receiverId: CUSTOMER_SERVICE_ID,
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

  // --- Send a Message via SignalR or Start a Conversation If Necessary ---
  const sendMessageToReceiver = async () => {
    if (!userId) return;
    if (isConversationLoading) return;
    if (!conversationId && conversationStatus !== 0 && conversationStatus) {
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
      }
      return;
    } else if (!conversationStatus && conversationStatus !== 0) {
      startNewConversationWithMessage(debouncedMessage);
    }

    if (!isConnected) {
      console.error('Not connected to the chat server.');
      return;
    }
    setIsSending(true);
    try {
      if (connectionRef.current?.state !== 'Connected') {
        console.error('SignalR connection is not established.');
        return;
      }
      if (!debouncedMessage.trim() || isSending || !userId) return;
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

  // --- Auto-Scroll Chat View When Messages Update ---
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
        {conversationStatus == 2 && (
          <div className="bg-yellow-100 text-yellow-800 p-2 text-center">
            Waiting for customer service to join the conversation. Please wait...
          </div>
        )}
        <ChatMessages messages={messages} messagesEndRef={messagesEndRef} />
        <ChatInput
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          sendMessage={sendMessageToReceiver}
          handleImageUpload={() => {}}
          isSending={isSending}
          status={conversationStatus === 0 ? 'connected' : 'pending'} // Pass status here
        />
      </div>
    </>
  );
}
