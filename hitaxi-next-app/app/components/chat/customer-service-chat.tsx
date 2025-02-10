'use client';
import { useState, useEffect, useRef, ChangeEvent } from 'react';
import { useGetUser } from '@/app/hooks/useUser';
import useStartConversation from '@/app/hooks/useStartConversation';
import { useSignalR, useDebounce } from '@/app/hooks/useSignalR';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import Navbar from '@/app/components/layout/navbar';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import useGetConversation from '@/app/hooks/useGetConversation';
import ChatInput from '@/app/components/chat/chat-input';
import ChatMessages from '@/app/components/chat/chat-messages';
import useGetConversations from '@/app/hooks/useGetAllTheConversations';
import { useCloseConversation } from '@/app/hooks/useCloseConversation';

export default function UserChat() {
  // --- State declarations ---
  const [messages, setMessages] = useState<any[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  // conversationStatus: 0 = open, 2 = pending, 1 = accepted/other
  const [conversationStatus, setConversationStatus] = useState<number | null>(null);
  const [isConversationLoading, setIsConversationLoading] = useState(false);
  const CUSTOMER_SERVICE_ID = process.env.NEXT_PUBLIC_CUSTOMER_SERIVE_ID || 'c3927749-1e41-4bcf-adba-6259f34d9286';
  console.log('CUSTOMER_SERVICE_ID:', CUSTOMER_SERVICE_ID);

  const [userId, setUserId] = useState<string | null>(null);
  const [receiverId, setReceiverId] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  // Used to display a waiting message/modal if conversation is pending.
  const [waitingForCustomer, setWaitingForCustomer] = useState(false);

  // --- Hooks for API calls ---
  const { User, isLoading: isUserLoading } = useGetUser();
  const { mutate: startConversation } = useStartConversation();
  const { mutate: getConversation } = useGetConversation();
  const { conversations, isLoading: isConversationLodaing } = useGetConversations();
  const { mutate: closeConversation } = useCloseConversation();

  // --- SignalR connection state ---
  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);
  const API_BASE_URL = process.env.NEXT_PUBLIC_HUB_URL || 'wss://localhost:7217/api/chatHub';

  // --- Initialize user and receiver IDs (without auto-starting a conversation) ---
  useEffect(() => {
    if (!isUserLoading && User) {
      setUserId(User.id);
      // For a regular user, the receiver is customer service.
      if (CUSTOMER_SERVICE_ID !== User.id) {
        setReceiverId(CUSTOMER_SERVICE_ID);
      }
    }
  }, [CUSTOMER_SERVICE_ID, User, isUserLoading]);

  // --- Function to start a new conversation with the given message ---
  const startNewConversation = (initialMessage: string) => {
    if (!User) return;
    // Call the startConversation endpoint with the first message
    startConversation(
      {
        senderId: User.id,
        receiverId: CUSTOMER_SERVICE_ID,
        text: initialMessage,
      },
      {
        onSuccess: (data: any) => {
          const newConversationId = data?.conversationId;
          if (newConversationId) {
            setConversationId(newConversationId);
            console.log('Started new conversation:', newConversationId);
            // Add the initial outgoing message to the local messages state.
            setMessages((prev) => [
              ...prev,
              {
                type: 'outgoing',
                content: initialMessage,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ]);
            setNewMessage('');
          }
        },
        onError: (error: any) => {
          console.error('Failed to start conversation:', error);
        },
      }
    );
  };

  // --- Poll conversation status if waiting for customer service ---
  useEffect(() => {
    if (waitingForCustomer && conversationId) {
      const intervalId = setInterval(() => {
        getConversation(conversationId, {
          onSuccess: (response) => {
            const status = response.data?.status;
            setConversationStatus(status);
            // If status is no longer pending (2), then stop waiting.
            if (status !== 2) {
              setWaitingForCustomer(false);
            }
          },
          onError: (error: any) => {
            console.error('Error polling conversation status:', error);
          },
        });
      }, 5000);
      return () => clearInterval(intervalId);
    }
  }, [waitingForCustomer, conversationId, getConversation]);

  // --- Handle outgoing message (triggered when user clicks Send) ---
  const sendMessageToReceiver = async () => {
    if (!debouncedMessage.trim() || isSending || !userId) return;

    // If there is no conversation yet, start one using this message.
    if (!conversationId) {
      setIsConversationLoading(true);
      startNewConversation(debouncedMessage);
      setIsConversationLoading(false);
      return;
    }
    // If a conversation exists but its status is pending (2), do not send a new one.
    if (conversationStatus === 2) {
      // Display a waiting message or modal.
      setWaitingForCustomer(true);
      console.log('Waiting for customer service to join the conversation...');
      return;
    }
    // Otherwise, send the message normally via SignalR.
    setIsSending(true);
    try {
      await sendMessage(userId, receiverId!, debouncedMessage);
      setMessages((prevMessages) => [
        ...prevMessages,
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

  // --- Handle incoming messages ---
  const handleReceivedMessage = (senderId: string, text: string) => {
    if (senderId === User?.id) return;
    console.log('Received message:', text, 'from', senderId);
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        type: 'incoming',
        content: text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // --- Handle image upload (optional) ---
  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUploadedImage(imageUrl);
    }
  };

  // --- SignalR: get sendMessage function ---
  const { sendMessage } = useSignalR({
    connectionRef,
    userId: userId,
    receiverId: receiverId!,
    conversationId: conversationId!,
    onMessageReceived: handleReceivedMessage,
    setIsConnected,
  });

  // --- Establish the WebSocket connection once a conversation is available ---
  useEffect(() => {
    if (!isUserLoading && User && conversationId) {
      const hubConnection = new HubConnectionBuilder()
        .withUrl(API_BASE_URL, {
          accessTokenFactory: () => localStorage.getItem('token') || '',
        })
        .withAutomaticReconnect([0, 2000, 10000, 30000])
        .build();

      if (hubConnection.state === 'Disconnected') {
        connectionRef.current = hubConnection;

        hubConnection.on('ReceiveMessage', (senderId, text) => {
          if (senderId !== userId) {
            handleReceivedMessage(senderId, text);
          }
        });

        hubConnection.onclose((error) => {
          console.error('Connection closed:', error);
          setIsConnected(false);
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
      }

      return () => {
        if (connectionRef.current) {
          console.log('Cleaning up connection');
          connectionRef.current.off('ReceiveMessage');
          connectionRef.current = null;
        }
      };
    }
  }, [User, isUserLoading, conversationId, userId]);

  // --- Auto-scroll to the bottom of the chat on new messages ---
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
        {/* Optionally, show a waiting modal or message if conversation is pending */}
        {waitingForCustomer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded">
              <p>Waiting for customer service to join the conversation...</p>
            </div>
          </div>
        )}
        <ChatMessages messages={messages} messagesEndRef={messagesEndRef} />
        <ChatInput
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          sendMessage={sendMessageToReceiver}
          handleImageUpload={handleImageUpload}
        />
      </div>
    </>
  );
}
