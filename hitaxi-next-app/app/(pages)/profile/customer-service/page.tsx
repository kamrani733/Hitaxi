'use client';
import { useState, useEffect, useRef } from 'react';
import { useGetUser } from '@/app/hooks/useUser';
import { useDebounce, useSignalR } from '@/app/hooks/useSignalR';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';

export default function ChatDetail() {
  const [messages, setMessages] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [receiverId, setReceiverId] = useState<string | null>(
    '3312b8f8-3ea6-46a6-8aeb-c1e3b328d375'
  );
  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300); // Debounce with 300ms delay
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { User, isLoading } = useGetUser();

  const conversationId = 'ca7e9e30-2628-420b-bb85-6bcb5dd70858';

  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_HUB_URL ?? '';

  // Handle received messages
  const handleReceivedMessage = (senderId: string, text: string) => {
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        type: 'incoming',
        content: text,
        time: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const { sendMessage } = useSignalR({
    connectionRef,
    userId,
    receiverId: receiverId!,
    conversationId,
    onMessageReceived: handleReceivedMessage,
    setIsConnected,
  });

  useEffect(() => {
    if (!isLoading && User) {
      setUserId(User.id);

      if (receiverId === User.id)
        setReceiverId('2995993b-db4d-4ac3-b468-803da3d55888');

      const hubConnection = new HubConnectionBuilder()
        .withUrl(API_BASE_URL, {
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
          // if (connectionRef.current) {
          try {
            console.log('kokkk');
            await hubConnection.start();
            console.log('kokkk');

            console.log('Connection established');
            await hubConnection.invoke('JoinConversation', conversationId);
            setIsConnected(true);
          } catch (error) {
            console.error('Failed to establish connection:', error);
          }
        };

        startConnection();
        // };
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
  }, [User, isLoading, receiverId, userId, conversationId]);

  const sendMessageToReceiver = async () => {
    if (debouncedMessage.trim() && !isSending && userId) {
      setIsSending(true);
      try {
        await sendMessage(userId, receiverId!, debouncedMessage); // Send message via the custom hook
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            type: 'outgoing',
            content: debouncedMessage,
            time: new Date().toLocaleTimeString(),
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

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`${
              message.type === 'outgoing'
                ? 'bg-yellow-200 self-end'
                : 'bg-black text-white self-start'
            } p-3 rounded-lg`}
          >
            {message.content}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-300 flex items-center gap-2 z-10">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') sendMessageToReceiver();
          }}
          className="flex-1 p-2 border border-gray-300 rounded-lg"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessageToReceiver}
          className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
        >
          Send
        </button>
      </div>
    </div>
  );
}
