'use client';
import { useState, useEffect, useRef, ChangeEvent } from 'react';
import { useGetUser } from '@/app/hooks/useUser';
import useStartConversation from '@/app/hooks/useStartConversation';
import { useDebounce, useSignalR } from '@/app/hooks/useSignalR';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import Navbar from '@/app/components/layout/navbar';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import useGetConversation from '@/app/hooks/useGetConversation';
import { getItem } from '@/app/core/utils/storage.service';

export default function ChatDetail() {
  const [messages, setMessages] = useState<any[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(
    'aa93f547-2b63-414f-861f-99cbd8bb763e'
  );
  const [isConversationLoading, setIsConversationLoading] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);
  const CustmerServiceId = '3312b8f8-3ea6-46a6-8aeb-c1e3b328d375';
  const [receiverId, setReceiverId] = useState<string | null>(CustmerServiceId);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const [newMessage, setNewMessage] = useState('');
  const debouncedMessage = useDebounce(newMessage, 300); // Debounce with 300ms delay
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { User, isLoading: isUserLoading } = useGetUser();
  const { mutate: startConversation } = useStartConversation();
  const { mutate: getConversation } = useGetConversation();
  const [isConnected, setIsConnected] = useState(false);
  const connectionRef = useRef<HubConnection | null>(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_HUB_URL ?? '';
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
      setUserId(User.id);
      fetchOrStartConversation();
      if (receiverId === User.id)
        setReceiverId('2995993b-db4d-4ac3-b468-803da3d55888');
    }
  }, [User, isUserLoading]);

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
            await hubConnection.start();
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

  useEffect(() => {
    scrollToBottom(); // Scroll after initial render as well
  }, []);

  const scrollToBottom = () => {
    console.log(messages);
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
        <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-8">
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
