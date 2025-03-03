'use client';
import { useState, useEffect, useRef, useCallback, useMemo, act } from 'react';
import { HubConnection, HubConnectionBuilder, HubConnectionState } from '@microsoft/signalr';
import { useQueryClient } from '@tanstack/react-query';
import { useDebounce, useSignalR } from '@/app/hooks/useSignalR';
import Navbar from '@/app/components/layout/navbar';
import ChatInput from './chat-input';
import ChatMessages from './chat-messages';
import useGetActiveTripConversations from '@/app/core/services/hooks/coversation/useGetActiveTripConversations';
import { messageToShow, tripMessage } from '@/app/core/types/message.type';
import useStartTripConversation from '@/app/core/services/hooks/coversation/useStartTripConversation';
import useGetConversation from '@/app/core/services/hooks/coversation/useGetConversation';
import { Conversation } from '@/app/core/types/conversation.type';
import { ConnectionStatusBanner } from './connection-status-banner';

interface UserChatProps {
  userId: string;
  receiverId: string;
  onClose: () => void;
}

const createMessage = (
  messageContent: string,
  type: tripMessage['type'],
  status: tripMessage['status'] = 'sent',
  id?: string,
  sentAt?: string,
  senderId?: string
): messageToShow => {
  const timestamp = sentAt ? new Date(sentAt) : new Date();
  return {
    id: id || crypto.randomUUID(),
    type,
    messageContent,
    time: timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    rawTime: timestamp.getTime(), // For proper sorting
    status,
    senderId: senderId || '',
    isRead: false,
    sentAt: sentAt || timestamp.toISOString(),
  };
};

export default function UserChat({ userId, receiverId, onClose }: UserChatProps) {
  const [inputMessage, setInputMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);

  const [conversationId, setConversationId] = useState<string | null>(null);
  const connectionRef = useRef<HubConnection | null>(null);
  const queryClient = useQueryClient();

  const conversationPollInterval = useRef<NodeJS.Timeout | null>(null);
  // conversationStatus: 0 = open, 2 = pending, 1 = closed/other
  const [messages, setMessages] = useState<any[]>([]);
  const debouncedMessage = useDebounce(inputMessage, 300);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { mutate: GetConversation } = useGetConversation();
  const { mutateAsync: startConversation } = useStartTripConversation();
  const { tripConversations } = useGetActiveTripConversations(userId);
  const [currentConversation, setCurrentConversation] = useState<any>(null);
  const [lastMessageId, setLastMessageId] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'searching' | 'connecting' | 'connected' | 'error'>(
    'searching'
  );
  const [isSearching, setIsSearching] = useState(true);

  // --- Handle Incoming Messages ---
  const handleReceivedMessage = (senderId: string, text: string) => {
    if (!senderId) return;
    setMessages((prev) => {
      const lastMessage = prev[prev.length - 1];
      // Only add the new message if it's not a duplicate of the last one.
      if (lastMessage && lastMessage.senderId === senderId && lastMessage.messageContent === text) {
        return prev;
      }
      const newMsg = createMessage(text, 'incoming', 'sent', undefined, new Date().toISOString(), senderId);
      return [...prev, newMsg];
    });
  };

  // --- Use SignalR for Outgoing Messaging ---
  const { sendMessage } = useSignalR({
    connectionRef,
    userId: userId,
    receiverId: receiverId!,
    conversationId: conversationId!,
    onMessageReceived: handleReceivedMessage,
    setIsConnected,
  });

  // --- Send Outgoing Message ---
  const sendMessageToReceiver = async () => {
    // No conversation ID found, starting new conversation...
    if (connectionStatus !== 'connected' && !conversationId) {
      console.log('No conversation ID found, starting new conversation...');
      const pendingConversation = {
        senderId: userId,
        receiverId,
        text: debouncedMessage,
      };

      // Start the conversation and await its response.
      const response = await startConversation(pendingConversation);
      const newConversationId = response.data.conversationId;
      await initializeConnection(newConversationId);
      setConversationId(newConversationId);
    }
    if (!debouncedMessage.trim() || isSending || !userId) return;
    setIsSending(true);

    try {
      await sendMessage(userId, receiverId!, debouncedMessage);

      setMessages((prev) => [
        ...prev,
        {
          type: 'outgoing',
          messageContent: debouncedMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setInputMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsSending(false);
    }
  };

  // Poll the conversation for new messages (only update if new messages are available)
  const startConversationPolling = useCallback(
    async (convId: string) => {
      const poll = async () => {
        try {
          await GetConversation(convId, {
            onSuccess: (data) => {
              const conversationData = data.data;
              setCurrentConversation(conversationData);
              if (!conversationData.messages || conversationData.messages.length === 0) return;
              const newMessages = conversationData.messages;
              const lastServerMessageId = newMessages[newMessages.length - 1].id;
              if (lastMessageId !== lastServerMessageId && messages.length >= 1) {
                setMessages((prev) => {
                  const existingIds = new Set(prev.map((m) => m.id));
                  const filteredNew = newMessages.filter((msg: any) => !existingIds.has(msg.id));
                  return [
                    ...prev,
                    ...filteredNew.map((msg: any) =>
                      createMessage(
                        msg.messageContent,
                        msg.senderId === userId ? 'outgoing' : 'incoming',
                        'sent',
                        msg.id,
                        msg.sentAt,
                        msg.senderId
                      )
                    ),
                  ].sort((a, b) => new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime());
                });
                setLastMessageId(lastServerMessageId);
              }
            },
            onError: (error) => {
              console.error('Poll error:', error);
            },
          });
        } catch (error) {
          console.error('Poll error:', error);
        }
      };

      await poll();
      conversationPollInterval.current = setInterval(poll, 5000);
    },
    [GetConversation, lastMessageId, userId]
  );

  // Stop conversation polling
  const stopConversationPolling = useCallback(() => {
    if (conversationPollInterval.current) {
      clearInterval(conversationPollInterval.current);
      conversationPollInterval.current = null;
    }
  }, []);

  // Initialize SignalR connection
  const initializeConnection = useCallback(
    async (convId: string) => {
      // If we already have a connected hub, return early.
      if (connectionRef.current && connectionRef.current.state === HubConnectionState.Connected) {
        return;
      }
      setConnectionStatus('connecting');

      const hubConnection = new HubConnectionBuilder()
        .withUrl(process.env.NEXT_PUBLIC_HUB_URL || 'https://localhost:7217/api/chatHub')
        .withAutomaticReconnect([0, 2000, 10000, 30000])
        .build();

      // Set up event listeners.
      hubConnection.on('ReceiveMessage', (senderId, text) => {
        if (senderId !== userId) {
          handleReceivedMessage(senderId, text);
        }
      });

      hubConnection.onclose((error) => {
        console.error('Connection closed:', error);
        setIsConnected(false);
      });

      try {
        await hubConnection.start();
        console.log('WebSocket connection established');
        // Use the convId passed into the function.
        await hubConnection.invoke('JoinConversation', convId);
        setConnectionStatus('connected');
        setIsConnected(true);
        connectionRef.current = hubConnection;
      } catch (error) {
        setConnectionStatus('error');
        console.error('Failed to establish connection:', error);
      }
    },
    [userId]
  );

  // Manage conversation lifecycle (start/stop polling based on conversationId)
  useEffect(() => {
    if (conversationId) {
      startConversationPolling(conversationId);
      queryClient.cancelQueries({ queryKey: ['TripConversations'] });
    } else {
      stopConversationPolling();
    }
    return () => stopConversationPolling();
  }, [conversationId, startConversationPolling, stopConversationPolling, queryClient]);

  // Function to close only the SignalR hub connection (without clearing conversation state)
  const closeHubConnection = useCallback(() => {
    if (connectionRef.current) {
      connectionRef.current.off('ReceiveMessage');
      connectionRef.current.stop().catch((err) => console.error('Error stopping connection:', err));
      connectionRef.current = null;
      setIsConnected(false);
      console.log('SignalR hub connection closed');
    }
  }, []);

  // Updated modal close handler: close the hub, then call onClose (conversation state remains intact)
  const handleCloseModal = useCallback(() => {
    closeHubConnection();
    onClose();
  }, [closeHubConnection, onClose]);

  // Map over server messages, create a raw timestamp for sorting, and then format the time.
  useEffect(() => {
    if (!currentConversation) return;

    if (!currentConversation.messages || currentConversation.messages.length === 0) {
      console.warn('No messages received, retrying...');
      GetConversation(conversationId!);
      return;
    }

    const serverMessages = currentConversation.messages
      .map((msg: any) => {
        // Assume msg.sentAt is a string or number.
        // If it's already a number, use it; otherwise, parse it.
        const rawTime = typeof msg.sentAt === 'number' ? msg.sentAt : new Date(msg.sentAt).getTime();
        return createMessage(
          msg.messageContent,
          msg.senderId === userId ? 'outgoing' : 'incoming',
          'sent',
          msg.id,
          rawTime,
          msg.senderId
        );
      })
      // Sort by rawTime in ascending order (older messages first)
      .sort((a: any, b: any) => a.rawTime - b.rawTime);

    // Update messages only if the server has more messages than currently loaded.
    // Only update if the new server message count is greater than the currently loaded ones.
    setMessages((prev) => {
      if (prev.length < serverMessages.length) {
        return serverMessages;
      }
      return prev;
    });
    /* eslint-disable react-hooks/exhaustive-deps */
  }, [currentConversation, userId, conversationId]);

  // Handle active conversation: if an active conversation is found, update the conversationId
  const handleActiveConversation = async (activeConv: Conversation) => {
    // Only update if conversationId changes
    if (activeConv.id !== conversationId && activeConv) {
      console.log('Active conversation found:', activeConv);
      setConversationId(activeConv.id);
      // Initialize connection before loading messages
      await initializeConnection(activeConv.id);
      // Force update of conversation data
      queryClient.invalidateQueries({ queryKey: ['TripConversations'] });
    }
  };

  // Active trip polling: if no conversationId, poll every 5 sec until an active conversation is found.
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    let mounted = true;
    const pollActiveConversations = async () => {
      try {
        // Force fresh data fetch
        queryClient.invalidateQueries({ queryKey: ['TripConversations'] });
        const activeConv = tripConversations?.data.find((conv: Conversation) => conv.status === 0);

        if (activeConv && mounted) {
          setIsSearching(false);
          await handleActiveConversation(activeConv);
          clearInterval(intervalId);
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
    };

    if (!conversationId) {
      setConnectionStatus('searching');
      setIsSearching(true);
      pollActiveConversations(); // Initial check
      intervalId = setInterval(pollActiveConversations, 5000);
    }

    return () => {
      mounted = false;
      clearInterval(intervalId);
    };
    /* eslint-disable react-hooks/exhaustive-deps */
  }, [conversationId, queryClient, userId, tripConversations]); // Include tripConversations here

  // Auto-scroll the chat view when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // --- Render the UI ---
  return (
    <div className="flex z-[100] max-w-screen-sm w-full fixed bg-dark1 flex-col h-screen">
      <div className="flex items-center justify-between bg-dark1 p-4">
        <Navbar title="Online Chat" hasChildNode={false} searchEnable={false} moreOptionEnable callEnable />
        <button onClick={handleCloseModal} className="p-2 rounded-xl text-dark1 font-bold bg-primary">
          Close Chat
        </button>
      </div>
      <ConnectionStatusBanner connectionStatus={connectionStatus} />

      {/* Ensure the messages container is scrollable and doesn't push the input off-screen */}
      <div className="flex flex-col h-screen">
        <div className="flex-1 overflow-hidden">
          {' '}
          {/* Add this container */}
          <ChatMessages messages={messages} messagesEndRef={messagesEndRef} />
        </div>
        <ChatInput
          newMessage={inputMessage}
          setNewMessage={setInputMessage}
          sendMessage={sendMessageToReceiver}
          handleImageUpload={() => {}}
          isSending={isSending}
          status={connectionStatus}
        />
      </div>
    </div>
  );
}
