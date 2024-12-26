'use client';
import { useState, useEffect, useRef, ChangeEvent } from 'react';
import { useGetUser } from '@/app/hooks/useUser';
import { useDebounce, useSignalR } from '@/app/hooks/useSignalR';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import Navbar from '@/app/components/layout/navbar';
import TopStatusBar from '@/app/components/layout/top-status-bar';
export default function ChatDetail() {
  const [messages, setMessages] = useState<any[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [receiverId, setReceiverId] = useState<string | null>(
    '3312b8f8-3ea6-46a6-8aeb-c1e3b328d375'
  );
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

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
  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // Generate a temporary URL for the image
      setUploadedImage(imageUrl);
    }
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
            time: new Date().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            }),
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
        <div className="flex-1 overflow-y-hidden p-4 space-y-4 pb-8">
          {/* Added pb-24 to prevent messages from going behind input */}
          {messages &&
            messages.length > 0 &&
            messages.map((message, index) => (
              <div
                key={index}
                className={`${
                  message.type === 'outgoing'
                    ? 'bg-primary text-dark2 self-end' // Outgoing message styles
                    : 'bg-dark3 text-white self-start' // Incoming message styles
                } p-4 rounded-lg relative max-w-sm shadow-md`}
                style={{
                  alignSelf:
                    message.type === 'outgoing' ? 'flex-end' : 'flex-start',
                  borderRadius:
                    message.type === 'outgoing'
                      ? '20px 20px 0 20px' // Rounded corners for outgoing
                      : '20px 20px 20px 0', // Rounded corners for incoming
                }}
              >
                {message.content}
                <span className="absolute bottom-1 right-2 text-xs text-gray-400">
                  {message.time}
                </span>
              </div>
            ))}
        </div>
        <div ref={messagesEndRef} />
      </div>

      <div className="relative bottom-5 w-full right-1 dark:bg-dark bg-light p-4 flex items-center z-10">
        <div className="flex items-center w-full gap-4 justify-between">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') sendMessageToReceiver();
            }}
            className="px-5 pr-12 py-5 h-[56px] rounded-xl dark:bg-dark9 bg-gray-50  text-[14px] w-full focus:outline-none focus:ring-1 focus:ring-yellow-500 shadow-md dark:shadow-none focus:bg-[#FEBB1B14]"
            placeholder="Type a message..."
          />
          <input
            type="file"
            name="image-upload"
            id="image-upload"
            onChange={handleImageUpload}
            className="sr-only w-[80%]"
          />
          {/* <div className="flex justify-center items-center duration-500 ease-in-out cursor-pointer bg-yellow-400 text-black rounded-full w-14 h-14 ml-3">
            <MicIcon />
          </div> */}
          <button
            onClick={sendMessageToReceiver}
            className="bg-primary text-sm text-dark2 font-bold p-4 rounded-3xl hover:bg-dark6"
          >
            Send
          </button>
        </div>
      </div>
    </>
  );
}
