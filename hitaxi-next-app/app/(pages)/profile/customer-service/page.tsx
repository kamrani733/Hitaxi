'use client';
import { useState, useEffect, useRef } from 'react';
import { HubConnectionBuilder, HubConnection } from '@microsoft/signalr';
import { useGetUser } from '@/app/hooks/useUser';

export default function ChatDetail() {
  const [messages, setMessages] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [receiverId, setReceiverId] = useState<string | null>(
    '3312b8f8-3ea6-46a6-8aeb-c1e3b328d375'
  );
  const [newMessage, setNewMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { User, isLoading } = useGetUser();
  const connectionRef = useRef<HubConnection | null>(null);

  const conversationId = 'ca7e9e30-2628-420b-bb85-6bcb5dd70858';
  const API_BASE_URL = process.env.NEXT_PUBLIC_HUB_URL ?? '';
  useEffect(() => {
    if (!isLoading && User) {
      setUserId(User.id);

      if (receiverId === User.id)
        setReceiverId('2995993b-db4d-4ac3-b468-803da3d55888');

      const initializeConnection = async () => {
        if (!connectionRef.current) {
          const hubConnection = new HubConnectionBuilder()
            .withUrl(API_BASE_URL, {
              accessTokenFactory: () => localStorage.getItem('token') ?? '',
            })
            .withAutomaticReconnect([0, 2000, 10000, 30000]) // Retry intervals
            .build();

          connectionRef.current = hubConnection;

          hubConnection.on('ReceiveMessage', (senderId, text) => {
            console.log('Received message:', senderId, text);
            if (senderId !== userId) {
              setMessages((prevMessages) => [
                ...prevMessages,
                {
                  type: 'incoming',
                  content: text,
                  time: new Date().toLocaleTimeString(),
                },
              ]);
            }
          });

          hubConnection.onclose((error) => {
            console.error('Connection closed:', error);
          });

          try {
            await hubConnection.start();
            console.log('Connection established');
            await hubConnection.invoke('JoinConversation', conversationId);
          } catch (error) {
            console.error('Failed to establish connection:', error);
          }
        }
      };

      initializeConnection();

      return () => {
        if (connectionRef.current) {
          connectionRef.current.off('ReceiveMessage');
          connectionRef.current.stop();
          connectionRef.current = null;
        }
      };
    }
  }, [User, isLoading, userId, receiverId, conversationId, API_BASE_URL]);

  const sendMessage = async () => {
    if (
      connectionRef.current &&
      connectionRef.current.state === 'Connected' &&
      newMessage.trim() &&
      !isSending
    ) {
      console.log('send message');
      setIsSending(true);
      try {
        await connectionRef.current.invoke(
          'SendMessage',
          userId,
          receiverId,
          newMessage,
          conversationId
        );
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            type: 'outgoing',
            content: newMessage,
            time: new Date().toLocaleTimeString(),
          },
        ]);
        setNewMessage('');
      } catch (error) {
        console.error('Error sending message:', error);
      } finally {
        setIsSending(false);
      }
    } else {
      console.error('Connection not established or invalid input');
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
            if (e.key === 'Enter') sendMessage();
          }}
          className="flex-1 p-2 border border-gray-300 rounded-lg"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600"
        >
          Send
        </button>
      </div>
    </div>
  );
}
