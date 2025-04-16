'use client';

import { ChangeEvent, useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/app/components/layout/navbar';
import OutgoingChatItem from '@/app/components/items/outgoing-chat-item';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import IncomingChatItem from '@/app/components/items/incoming-chat-item';
import { GetConversation } from '@/app/core/services/api/convorsation/get-conversation';
import { useSendMessage } from '@/app/core/services/hooks/coversation/useSendMessage';
import Image from 'next/image';
import MicIcon from '@/public/svg/mic-icon.svg';
import AddImageIcon from '@/public/svg/image-add-icon.svg';
import { Participant } from '@/app/core/types/inbox.type';
import { Message } from '@/app/core/types/message.type';
import { useTranslation } from 'react-i18next';

interface Conversation {
  id: string;
  participant1: Participant;
  participant2: Participant;
  status: number;
  category: number;
  messages: Message[];
}

export default function Container(): JSX.Element {
  const { t } = useTranslation('inbox');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const searchParams = useSearchParams();
  const conversationId = searchParams.get('id');
  const { mutate: sendMessage, isPending: isSending } = useSendMessage();

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchConversation = async () => {
      if (!conversationId) return;

      try {
        setIsLoading(true);
        const response = await GetConversation(conversationId);
        if (response?.data) {
          // Map the API response to our expected structure
          const conversationData = {
            id: response.data.id,
            participant1: response.data.participant1,
            participant2: response.data.participant2,
            status: response.data.status,
            category: response.data.category,
            messages: response.data.messages || [],
          };
          setConversation(conversationData);
          setMessages(conversationData.messages);
        }
      } catch (error) {
        console.error('Error fetching conversation:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchConversation();
  }, [conversationId]);

  // Function to handle image upload
  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setUploadedImage(imageUrl);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, newMessage]);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewMessage(e.target.value);
  };

  const handleInputKeyPress = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newMessage.trim() && conversationId && conversation) {
      const messageText = newMessage.trim();

      // Create the message object according to the Message type
      const messageObj: Message = {
        senderId: conversation.participant1.userName,
        content: messageText,
        sentAt: new Date().toISOString(),
        isRead: false,
      };

      try {
        // Send the message using the API
        await sendMessage(messageObj);

        // Add the message to the local state
        setMessages([...messages, messageObj]);
        setNewMessage('');
      } catch (error) {
        console.error('Error sending message:', error);
      }
    }
  };

  const sortedMessages = [...messages].sort((a, b) => {
    const timeA = new Date(a.sentAt).getTime();
    const timeB = new Date(b.sentAt).getTime();
    return timeA - timeB;
  });

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">{t('Loading...')}</div>;
  }

  return (
    <div className="flex flex-col h-screen">
      <Navbar
        title={conversation?.participant1?.fullName || t('Chat')}
        hasChildNode={true}
        searchEnable={false}
        moreOptionEnable={true}
        callEnable={true}
      />
      <div className="flex w-auto justify-center">
        <TopStatusBar status={t('Today')} />
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {sortedMessages && sortedMessages.length > 0 ? (
          sortedMessages?.map((chat, index) => {
            const isOutgoing = chat.senderId === conversation?.participant1.userName;
            return isOutgoing ? (
              <div key={index} className="flex justify-end mb-4">
                <OutgoingChatItem
                  message={chat.content}
                  created_at={new Date(chat.sentAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                />
              </div>
            ) : (
              <div key={index} className="flex justify-start mb-4">
                <IncomingChatItem
                  message={chat.content}
                  created_at={new Date(chat.sentAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                />
              </div>
            );
          })
        ) : (
          <div className="flex justify-center items-center h-full">
            <span className="text-gray-500">{t('No messages yet. Start a conversation!')}</span>
          </div>
        )}

        {uploadedImage && (
          <div className="flex justify-end mb-4">
            <Image
              src={uploadedImage}
              alt="Uploaded"
              width={140}
              height={140}
              className="w-32 h-32 object-cover rounded-3xl"
            />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4">
        <div className="flex justify-between">
          <div className="relative w-full items-center">
            <input
              type="text"
              name="message"
              id="message"
              value={newMessage}
              onChange={handleInputChange}
              onKeyDown={handleInputKeyPress}
              placeholder={t('Message...')}
              className="px-5 pr-12 py-5 h-[56px] rounded-xl dark:bg-dark9 bg-gray-50  text-[14px] w-full focus:outline-none focus:ring-1 focus:ring-yellow-500 shadow-md dark:shadow-none focus:bg-[#FEBB1B14]"
              disabled={isSending}
            />
            <label
              htmlFor="image-upload"
              className="absolute right-5 bottom-4 flex h-8.5 w-8.5 cursor-pointer items-center"
            >
              <AddImageIcon />
              <input
                type="file"
                name="image-upload"
                id="image-upload"
                onChange={handleImageUpload}
                className="sr-only"
              />
            </label>
          </div>
          <div className="flex justify-center items-center duration-500 ease-in-out cursor-pointer bg-yellow-400 text-black rounded-full w-14 h-14 ml-3">
            <MicIcon />
          </div>
        </div>
      </div>
    </div>
  );
}
