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
import { useAcceptConversation } from '@/app/hooks/useAcceptConversation';
import { useGetPendingConversation } from '@/app/hooks/useGetPendingConversation';

export default function ChatDetail() {
  const [messages, setMessages] = useState<any[]>([]);
  const [conversationId, setConversationId] = useState<string | null>('aa93f547-2b63-414f-861f-99cbd8bb763e');
  const [isConversationLoading, setIsConversationLoading] = useState(false);
  const CUSTOMER_SERVICE_ID = process.env.NEXT_PUBLIC_CUSTOMER_SERIVE_ID || 'c3927749-1e41-4bcf-adba-6259f34d9286';

  const [userId, setUserId] = useState<string | null>(null);
  const [receiverId, setReceiverId] = useState<string | null>();
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300); // Debounce with 300ms delay
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { User, isLoading: isUserLoading } = useGetUser();
  const { mutate: startConversation } = useStartConversation();
  const { mutate: getConversation } = useGetConversation();
  const { conversations, getConversations } = useGetConversations();
  const { mutate: acceptConversation } = useAcceptConversation();
  const { mutate: getPendingConversations } = useGetPendingConversation();

  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);
  const API_BASE_URL = process.env.NEXT_PUBLIC_HUB_URL || 'wss://localhost:7217/api/chatHub';
  //Fetch Conversations
  const fetchOrStartConversation = async () => {
    setIsConversationLoading(true);
    const storedConversationId = conversationId; //For real customer getItem('conversationId');

    if (storedConversationId && User) {
      // Check if conversation exists and is open
      getConversation(storedConversationId, {
        onSuccess: (response) => {
          const conversationStatus = response.data?.status;
          if (conversationStatus == 0) {
            setConversationId(storedConversationId);
            setIsConversationLoading(false);
            console.log('conversation is still open, we use it.');
          }
        },
        onError: (error: any) => {
          console.error('Failed to get conversation:', error);
        },
      });

      // If there isn't any conversation id, create one
    } else {
      startConversation(
        {
          senderId: User.id,
          receiverId: receiverId!, // Replace with the actual receiver ID
          text: 'Hello, How can I help you?',
        },
        {
          onSuccess: (data: any) => {
            const newConversationId = data?.conversationId;
            if (newConversationId) {
              setConversationId(newConversationId);
            }
          },
          onError: (error: any) => {
            console.error('Failed to start conversation:', error);
          },
        }
      );
    }
  };

  useEffect(() => {
    if (!isUserLoading && User) {
      if (CUSTOMER_SERVICE_ID !== User.id) setReceiverId(CUSTOMER_SERVICE_ID);
      setUserId(User.id);
      fetchOrStartConversation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [User, isUserLoading, receiverId]);

  // Handle received messages
  const handleReceivedMessage = (senderId: string, text: string) => {
    // Ignore the message if it's from the current user
    if (senderId === User.id) return;
    console.log('test recieve', text, senderId, userId);
    // Add the incoming message to the state
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        type: 'incoming',
        content: text,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ]);
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // Generate a temporary URL for the image
      setUploadedImage(imageUrl);
    }
  };

  const { sendMessage } = useSignalR({
    connectionRef,
    userId: userId,
    receiverId: receiverId!,
    conversationId: conversationId!,
    onMessageReceived: handleReceivedMessage,
    setIsConnected,
  });

  useEffect(() => {
    if (!isUserLoading && User && conversationId) {
      const hubConnection = new HubConnectionBuilder()
        .withUrl(API_BASE_URL ?? 'wss://localhost:7217/chatHub', {
          accessTokenFactory: () => localStorage.getItem('token') ?? '',
        })

        .withAutomaticReconnect([0, 2000, 10000, 30000]) // Retry intervals
        .build();

      if (hubConnection.state === 'Disconnected') {
        connectionRef.current = hubConnection;

        hubConnection.on('ReceiveMessage', (senderId, text) => {
          if (senderId !== userId) {
            handleReceivedMessage(senderId, text); // Pass the received message to the parent component
          }
        });

        hubConnection.onclose((error) => {
          console.error('Connection closed:', error);
          setIsConnected(false);
        });

        const startConnection = async () => {
          try {
            await hubConnection.start();
            console.log('Connection established');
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
          // connectionRef.current.stop();
          connectionRef.current = null;
        }
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [User, isUserLoading, conversationId]);

  // Only add the outgoing message to the state when the user sends it
  const sendMessageToReceiver = async () => {
    if (debouncedMessage.trim() && !isSending && userId) {
      setIsSending(true);
      try {
        // Send the message via SignalR (custom hook)
        await sendMessage(userId, receiverId!, debouncedMessage);

        // Add the outgoing message to the state only once (this happens when user sends the message)
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            type: 'outgoing',
            content: debouncedMessage,
            time: new Date().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        ]);

        // Clear the input field after sending
        setNewMessage('');
      } catch (error) {
        console.error('Error sending message:', error);
      } finally {
        setIsSending(false);
      }
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom(); // Scroll after initial render as well
  }, []);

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
          handleImageUpload={handleImageUpload}
        />
      </div>
    </>
  );
}
