'use client';

import { useState, useEffect, useRef } from 'react';
import { useGetUser } from '@/app/hooks/useUser';
import { useSignalR, useDebounce } from '@/app/hooks/useSignalR';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import Navbar from '@/app/components/layout/navbar';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import ChatInput from '@/app/components/chat/chat-input';
import ChatMessages from '@/app/components/chat/chat-messages';
import { useGetPendingConversation } from '@/app/hooks/useGetPendingConversation';
import { useAcceptConversation } from '@/app/hooks/useAcceptConversation';
import { useCloseConversation } from '@/app/hooks/useCloseConversation';
import { PendingConversationModal } from '@/app/components/chat/pending-conversations';
import useGetConversations from '@/app/hooks/useGetAllTheConversations';
import { Conversation } from '@/app/core/types/conversation.type';
import { Message } from 'postcss';
import useGetConversation from '@/app/hooks/useGetConversation';

export default function CustomerServiceChat() {
  // --- Active Conversation & Chat State ---
  const [conversationId, setConversationId] = useState<string | null>(null);
  // conversationStatus: 0 = open, 2 = pending, 1 = closed/other
  const [conversationStatus, setConversationStatus] = useState<number | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { mutate: getConversation } = useGetConversation();
  const messagesLoadedRef = useRef(false);

  // --- Pending Conversations State ---
  const [pendingConversations, setPendingConversations] = useState<any[]>([]);

  // --- API Hooks ---
  const { User, isLoading: isUserLoading } = useGetUser();
  const { mutate: getPendingConversations } = useGetPendingConversation();
  const { mutate: acceptConversation } = useAcceptConversation();
  const { mutate: closeConversation } = useCloseConversation();
  const { conversations } = useGetConversations();

  // --- Local User & Receiver IDs ---
  const [userId, setUserId] = useState<string | null>(null);
  // The receiver for the active conversation is set when accepting a pending request.
  const [receiverId, setReceiverId] = useState<string | null>(null);

  // --- SignalR Connection State ---
  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);

  // --- Initialize User ---
  useEffect(() => {
    if (!isUserLoading && User) {
      setUserId(User.id);
    }
  }, [User, isUserLoading]);

  // --- Poll for Pending Conversations Every 5 Seconds ---
  useEffect(() => {
    if (conversationId) {
      getConversation(conversationId, {
        onSuccess: (response) => {
          // Assuming your API returns the conversation details with messages in response.data.messages
          if (!messagesLoadedRef.current && response.data?.messages) {
            const loadedMessages = response.data.messages;
            if (messages.length == 0) {
              const formattedMessages = loadedMessages.map((msg: Message) => ({
                // Adjust the mapping as needed (here we assume each message has senderId, text, and createdAt)
                type: msg.senderId === User?.id ? 'outgoing' : 'incoming',
                content: msg.messageContent,
                time: new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              }));
              setMessages(formattedMessages);
            }
          }
        },
        onError: (error: any) => {
          console.error('Error loading conversation messages:', error);
        },
      });
    }
  }, [conversationId, User]);

  useEffect(() => {
    if (!conversationId) {
      // First, check if there is any active conversation in the updated list.
      // (This will only set conversationId if there is truly an active one.)
      const activeConversation = conversations?.data?.find((conv: Conversation) => conv.status === 0);
      if (activeConversation) {
        setConversationId(activeConversation.id);
        setConversationStatus(0);
        setReceiverId(activeConversation.participant1.userName);
        return;
      }

      // Otherwise, poll for pending conversations.
      const pollPending = () => {
        getPendingConversations(undefined, {
          onSuccess: (response) => {
            if (response.data?.length > 0) {
              setPendingConversations(response.data);
            } else {
              setPendingConversations([]);
            }
          },
          onError: (error: any) => {
            console.error('Error fetching pending conversations:', error);
          },
        });
      };

      pollPending();
      const intervalId = setInterval(pollPending, 5000);
      return () => clearInterval(intervalId);
    }
  }, [conversationId, getPendingConversations, conversations]);

  // --- Accept a Pending Conversation ---
  // When accepting, use the conversation's Participant1 id as the receiver.
  const handleAcceptConversation = (convId: string, conv: any) => {
    acceptConversation(convId, {
      onSuccess: () => {
        setConversationId(convId);
        setConversationStatus(0); // mark as open
        // Set receiver to the initiating user's id (from participant1)
        setReceiverId(conv.participant1.userName);
        // Clear pending conversations so modal disappears.
        setPendingConversations([]);
      },
      onError: (error: any) => {
        console.error('Error accepting conversation:', error);
      },
    });
  };
  const handleConnectionClose = () => {
    setIsConnected(false);
    if (connectionRef.current) {
      connectionRef.current.off('ReceiveMessage');
      connectionRef.current = null;
    }
    setMessages([]); // Clear messages when the connection is closed
    setConversationId(null); // Reset conversationId to null
    setConversationStatus(null); // Reset conversationStatus to null
    messagesLoadedRef.current = false;

    console.log('WebSocket connection closed and messages cleared');
  };
  // --- Dismiss a Pending Conversation ---
  // On dismiss, close the pending conversation and update the pending list.
  const handleDismissConversation = (convId: string) => {
    closeConversation(convId, {
      onSuccess: () => {
        console.log('Dismissed conversation:', convId);
        setPendingConversations((prev) => prev.filter((conv: any) => conv.id !== convId));
      },
      onError: (error: any) => {
        console.error('Error dismissing conversation:', error);
      },
    });
  };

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
    userId: userId,
    receiverId: receiverId!,
    conversationId: conversationId!,
    onMessageReceived: handleReceivedMessage,
    setIsConnected,
  });

  // --- Send Outgoing Message ---
  const sendMessageToReceiver = async () => {
    if (!debouncedMessage.trim() || isSending || !userId || !conversationId) return;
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

  // --- Establish the WebSocket Connection Once a Conversation is Active ---
  useEffect(() => {
    if (!isUserLoading && User && conversationId) {
      const hubConnection = new HubConnectionBuilder()
        .withUrl('https://localhost:7217/api/chatHub')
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
          connectionRef.current.off('ReceiveMessage');
          connectionRef.current = null;
        }
      };
    }
  }, [User, isUserLoading, conversationId, userId]);

  // --- Auto-scroll the Chat View on New Messages ---
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- Render the UI ---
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
          <TopStatusBar status={conversationId ? 'Active Chat' : 'Pending Chats'} />
        </div>

        {/* Show Pending Conversation Modal(s) if no active conversation */}
        {!conversationId &&
          pendingConversations.length > 0 &&
          pendingConversations.map((conv: any) => (
            <PendingConversationModal
              key={conv.id}
              conversation={conv}
              onAccept={(convId: string) => handleAcceptConversation(convId, conv)}
              onDismiss={(convId: string) => handleDismissConversation(convId)}
            />
          ))}

        {/* Active Chat Interface */}
        {conversationId && (
          <>
            <button
              onClick={() => {
                if (conversationId) {
                  closeConversation(conversationId, {
                    onSuccess: () => {
                      console.log('Closed conversation:', conversationId);
                      // Reset the conversation state:

                      handleConnectionClose();
                      // Optionally, if you need to disconnect SignalR, do it here.
                    },
                    onError: (error: any) => {
                      console.error('Error closing conversation:', error);
                    },
                  });
                }
              }}
              className="mb-4 w-[70%] px-4 py-2 rounded-md bg-red-500 text-light1 self-center"
            >
              Close Conversation
            </button>
            <ChatMessages messages={messages} messagesEndRef={messagesEndRef} />
            <ChatInput
              newMessage={newMessage}
              setNewMessage={setNewMessage}
              sendMessage={sendMessageToReceiver}
              handleImageUpload={() => {}}
            />
          </>
        )}
      </div>
    </>
  );
}
