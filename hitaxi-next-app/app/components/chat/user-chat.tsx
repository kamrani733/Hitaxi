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
import useSignalRConnection from '@/app/hooks/useSignalRConnection'; // Import the custom hook

export default function UserChat() {
  // --- UI state ---
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // --- Conversation state ---
  const [conversationId, setConversationId] = useState<string | null>(null);
  // conversationStatus: 0 = open, 1 = accepted, 2 = pending
  const [conversationStatus, setConversationStatus] = useState<number | null>(null);
  const [isConversationLoading, setIsConversationLoading] = useState(false);
  const CUSTOMER_SERVICE_ID = process.env.NEXT_PUBLIC_CUSTOMER_SERIVE_ID || 'c3927749-1e41-4bcf-adba-6259f34d9286';
  const [isConversationsPending, setisConversationsPending] = useState<boolean>(false);

  // --- User and receiver IDs ---
  const [userId, setUserId] = useState<string | null>(null);
  const [receiverId, setReceiverId] = useState<string | null>(null);

  // --- API hooks ---
  const { User, isLoading: isUserLoading } = useGetUser();
  const { mutate: startConversation } = useStartConversation();
  const { mutate: getConversation } = useGetConversation();
  const { conversations, isLoading } = useGetConversations();

  // --- SignalR connection state ---
  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);
  // Use HTTP for local development; in production, set NEXT_PUBLIC_HUB_URL to an HTTPS endpoint.

  // --- SignalR: Handle Incoming Messages ---
  const handleReceivedMessage = (senderId: string, text: string) => {
    if (senderId === User?.id) return;
    setMessages((prev) => [
      ...prev,
      {
        type: 'incoming',
        content: text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // --- Use SignalR for Outgoing Messaging ---
  const { sendMessage } = useSignalR({
    connectionRef,
    userId: User.id,
    receiverId: receiverId!,
    conversationId: conversationId!,
    onMessageReceived: handleReceivedMessage,
    setIsConnected,
  });

  // --- Initialize user and receiver IDs ---
  useEffect(() => {
    if (!isUserLoading && User) {
      setUserId(User.id);
      // For a regular user, receiver is set to customer service.
      if (CUSTOMER_SERVICE_ID !== User.id) {
        setReceiverId(CUSTOMER_SERVICE_ID);
      }
    }
  }, [CUSTOMER_SERVICE_ID, User, isUserLoading]);

  // --- Function to handle the disconnection and reset state ---
  const handleConnectionClose = () => {
    setIsConnected(false);
    if (connectionRef.current) {
      connectionRef.current.off('ReceiveMessage'); // Unsubscribe from event
      connectionRef.current = null; // Reset connection reference
    }
    setMessages([]); // Clear messages when the connection is closed
    setConversationId(null); // Reset conversationId to null
    setConversationStatus(null); // Reset conversationStatus to null
    console.log('WebSocket connection closed and messages cleared');
  };

  // --- 1. Load all conversations, then load the open one (if any) ---
  // Update the fetchConversations function for regular users
  // --- Poll conversations every 30 seconds to update conversation state ---
  useEffect(() => {
    if (conversations?.data && conversations.data.length > 0) {
      // Look for an active conversation (status 0 or 1)
      const activeConv = conversations.data.find((conv: any) => conv.status === 0);
      const pendingconv = conversations.data.find((conv: any) => conv.status === 2);

      if (activeConv) {
        setConversationId(activeConv.id);
        setConversationStatus(activeConv.status);
        setisConversationsPending(false);
        setReceiverId(activeConv.participant2.userName); // <-- Ensure receiverId is set
      } else {
        setConversationId(null);
        setConversationStatus(null);
        if (pendingconv) {
          setisConversationsPending(true);
        } else {
          setisConversationsPending(false);
        }
      }
    }
  }, [conversations]);

  useEffect(() => {
    if (conversationId) {
      const intervalId = setInterval(() => {
        getConversation(conversationId, {
          onSuccess: (response) => {
            const status = response.data?.status;
            setConversationStatus(status);
            if (status === 1) {
              console.log('Conversation closed');
              handleConnectionClose(); // Close the connection and reset state
              setIsConnected(false);
            }
          },
          onError: (error: any) => {
            console.error('Error polling conversation status:', error);
          },
        });
      }, 10000); // Poll every 30 seconds
      return () => clearInterval(intervalId); // Cleanup interval on component unmount
    }
  }, [conversationId, getConversation]);

  // --- Poll the single conversation's status every 30 seconds if one exists ---
  useEffect(() => {
    if (conversationId) {
      const intervalId = setInterval(() => {
        getConversation(conversationId, {
          onSuccess: (response) => {
            const status = response.data?.status;
            setConversationStatus(status);
            if (status === 1) {
              console.log('Conversation closed');
              handleConnectionClose();
              setIsConnected(false);
            }
          },
          onError: (error: any) => {
            console.error('Error polling conversation status:', error);
          },
        });
      }, 30000);
      return () => clearInterval(intervalId);
    }
  }, [conversationId, getConversation]);

  // --- Start WebSocket connection only when conversation is active (status 0 or 1) ---
  useEffect(() => {
    if (!isUserLoading && User && conversationId && (conversationStatus === 0 || conversationStatus === 1)) {
      if (!connectionRef.current) {
        // Prevent reconnecting if already connected
        const hubConnection = new HubConnectionBuilder()
          .withUrl('https://localhost:7217/api/chatHub', {
            accessTokenFactory: () => localStorage.getItem('token') || '',
          })
          .withAutomaticReconnect([0, 2000, 10000, 30000])
          .build();

        hubConnection.on('ReceiveMessage', (senderId, text) => {
          if (senderId !== userId) {
            setMessages((prev) => [
              ...prev,
              {
                type: 'incoming',
                content: text,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ]);
          }
        });

        hubConnection.onclose((error) => {
          console.error('Connection closed:', error);
          setIsConnected(false);
          handleConnectionClose(); // Call the handler when the connection closes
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
  }, [User, isUserLoading, conversationId, conversationStatus, userId]);

  // --- Function to start a new conversation with the initial message ---
  // When there is no active conversation, this function is called.
  // It calls the startConversation endpoint and explicitly sets conversationStatus to pending (2).
  const startNewConversationWithMessage = (initialMessage: string) => {
    if (!User) return;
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
            setConversationStatus(2); // Mark as pending
            // Append the initial outgoing message to local state.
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
          setIsConversationLoading(false);
        },
        onError: (error: any) => {
          console.error('Failed to start conversation:', error);
          setIsConversationLoading(false);
        },
      }
    );
  };

  const sendMessageToReceiver = async () => {
    if (!debouncedMessage.trim() || isSending || !userId) return;

    // Prevent sending if a conversation is currently being initiated.
    if (isConversationLoading) return;
    // If there’s no conversation yet...
    if (!conversationId && conversationStatus !== 0) {
      // If the conversation is marked as pending (status 2), just store the message locally.
      if (conversationStatus === 2) {
        console.log('Conversation is pending; message stored locally.');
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
      // Otherwise, start a new conversation.
      setIsConversationLoading(true);
      if (!isConversationsPending) startNewConversationWithMessage(debouncedMessage);
      // Do not clear isConversationLoading here – let the API callback handle that.
      return;
    }

    // At this point, a conversation exists.
    if (!isConnected) {
      console.error('Not connected to the chat server.');
      // Optionally, you can attempt reconnection here.
      return;
    }

    // Send the message via SignalR.
    setIsSending(true);
    try {
      console.log('Sending message with:', { userId, receiverId, conversationId });
      console.log('Connection state:', connectionRef.current?.state);

      if (connectionRef.current?.state !== 'Connected') {
        console.error('SignalR connection is not established.');
        return;
      }
      if (connectionRef.current && connectionRef.current.state === 'Connected') {
        await sendMessage(userId, receiverId!, debouncedMessage);
        console.log('Message sent:', debouncedMessage);
        setMessages((prev) => [
          ...prev,
          {
            type: 'outgoing',
            content: debouncedMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setNewMessage('');
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsSending(false);
    }
  };

  // --- Auto-scroll chat view ---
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
        {isConversationsPending && (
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
        />
      </div>
    </>
  );
}
