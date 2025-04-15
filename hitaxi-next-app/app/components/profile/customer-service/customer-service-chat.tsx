'use client';

import { useState, useEffect, useRef } from 'react';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import { useSignalR, useDebounce } from '@/app/hooks/useSignalR';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import Navbar from '@/app/components/layout/navbar';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import { useGetPendingConversation } from '@/app/core/services/hooks/coversation/useGetPendingConversation';
import { useAcceptConversation } from '@/app/core/services/hooks/coversation/useAcceptConversation';
import { useCloseConversation } from '@/app/core/services/hooks/coversation/useCloseConversation';
import { Conversation } from '@/app/core/types/conversation.type';
import { Message } from 'postcss';
import useGetActiveCustomerConversations from '@/app/core/services/hooks/coversation/useGetCustomerConversations';
import useGetConversation from '@/app/core/services/hooks/coversation/useGetConversation';
import ChatInput from '../../inbox/chat/chat-input';
import ChatMessages from '../../inbox/chat/chat-messages';
import { PendingConversationModal } from './pending-conversations';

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
  const { customerConversations } = useGetActiveCustomerConversations();

  // --- Local User & Receiver IDs ---
  const [userId, setUserId] = useState<string | null>(null);
  // The receiver for the active conversation is set when accepting a pending request.
  const [receiverId, setReceiverId] = useState<string | null>(null);

  // --- Chat Closed Flag ---
  // When true, we ignore any conversation from the conversation list.
  const [isChatClosed, setIsChatClosed] = useState(false);

  // --- SignalR Connection State ---
  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);

  // --- Initialize User ---
  useEffect(() => {
    if (!isUserLoading && User) {
      setUserId(User.id);
    }
  }, [User, isUserLoading]);

  const pollConversation = (activeConversationId: string) => {
    getConversation(activeConversationId, {
      onSuccess: (response) => {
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
  // --- Poll for Pending Conversations Every 5 Seconds ---
  useEffect(() => {
    if (!conversationId) {
      // If a conversation has been closed, do not immediately reassign conversationId.
      if (!isChatClosed) {
        // First, check if there is any active conversation in the updated list.
        const activeConversation = customerConversations?.data.find(
          (conv: Conversation) => conv.status === 0 && conv.category == 0
        );
        if (activeConversation) {
          setConversationId(activeConversation.id);
          setConversationStatus(0);
          setReceiverId(activeConversation.participant1.userName);
          pollConversation(activeConversation.id);
          if (!messagesLoadedRef.current && activeConversation.messages) {
            const formattedMessages = messages.map((msg: Message) => ({
              type: msg.senderId === User?.id ? 'outgoing' : 'incoming',
              content: msg.content,
              time: new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            }));
            setMessages(formattedMessages);
            messagesLoadedRef.current = true;
          }
          return;
        }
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversationId, getPendingConversations, customerConversations, isChatClosed]);

  // --- Accept a Pending Conversation ---
  // When accepting, clear the closed flag.
  const handleAcceptConversation = (convId: string, conv: any) => {
    acceptConversation(convId, {
      onSuccess: () => {
        setConversationId(convId);
        setConversationStatus(0); // mark as open
        setReceiverId(conv.participant1.userName);
        setPendingConversations([]);
        setIsChatClosed(false);

        // Send an automatic welcome message
        const welcomeMessage = 'Hi Taxi Team, how can I help you?';
        sendMessage(User.id, conv.participant1.userName, welcomeMessage)
          .then(() => {
            setMessages((prev) => [
              ...prev,
              {
                type: 'outgoing',
                content: welcomeMessage,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ]);
          })
          .catch((error) => console.error('Error sending welcome message:', error));
      },
      onError: (error: any) => {
        console.error('Error accepting conversation:', error);
      },
    });
  };

  // --- Close Conversation Handler ---
  const handleConnectionClose = () => {
    setIsConnected(false);
    if (connectionRef.current) {
      connectionRef.current.off('ReceiveMessage');
      connectionRef.current = null;
    }
    setMessages([]);
    setConversationId(null);
    setConversationStatus(null);
    messagesLoadedRef.current = false;
    // Set the closed flag so that the conversation is not re-established immediately.
    setIsChatClosed(true);
    console.log('WebSocket connection closed and messages cleared');
  };

  // --- Dismiss a Pending Conversation ---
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
        .withUrl(process.env.NEXT_PUBLIC_HUB_URL || 'https://localhost:7217/api/chatHub')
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
    /* eslint-disable-next-line */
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
                      // Reset the conversation state and prevent reconnection.
                      handleConnectionClose();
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
              isSending={isSending}
              status={conversationStatus === 0 ? 'connected' : 'pending'} // Pass status here
            />
          </>
        )}
      </div>
    </>
  );
}
