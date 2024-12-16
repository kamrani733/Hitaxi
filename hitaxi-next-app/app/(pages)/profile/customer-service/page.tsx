'use client';

import { ChangeEvent, useState, useEffect, useRef } from 'react';

import Navbar from '@/app/components/layout/navbar';
import chatData from '@/app/config/mock/chats.json';
import OutgoingChatItem from '@/app/components/items/outgoing-chat-item';
import TopStatusBar from '@/app/components/layout/top-status-bar';
import IncomingChatItem from '@/app/components/items/incoming-chat-item';

import Image from 'next/image';
import MicIcon from '@/public/svg/mic-icon.svg';
import AddImageIcon from '@/public/svg/image-add-icon.svg';

export default function ChatDetail(): JSX.Element {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const chat = chatData.find((chat) => chat.id === 1);
  const [messages, setMessages] = useState(chat?.messages);

  // Function to handle image upload
  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); // Generate a temporary URL for the image
      setUploadedImage(imageUrl);
    }
  };
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [newMessage]); // Run when messages change

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewMessage(e.target.value);
  };

  const handleInputKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newMessage.trim()) {
      const newOutgoingMessage = {
        type: 'outgoing',
        content: newMessage.trim(),
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      // Update the chat messages array here
      messages && setMessages([...messages, newOutgoingMessage]);

      // Clear the input field
      setNewMessage('');
    }
  };
  const sortedMessages =
    messages &&
    [...messages].sort((a, b) => {
      // Assuming time is a string in HH:MM format
      const timeA = a.time.split(':').map(Number);
      const timeB = b.time.split(':').map(Number);
      return timeA[0] - timeB[0] || timeA[1] - timeB[1];
    });

  return (
    <div>
      <Navbar
        title="Customer Service"
        hasChildNode={true}
        searchEnable={false}
        moreOptionEnable={true}
        callEnable={true}
      />
      <div className="flex flex-col">
        <div className="flex w-auto justify-center">
          <TopStatusBar status="Today" />
        </div>
        {sortedMessages && sortedMessages.length > 0 ? (
          sortedMessages?.map((chat, index) => {
            return chat.type === 'outgoing' ? (
              <div key={index} className="flex justify-end">
                <OutgoingChatItem
                  message={chat.content}
                  created_at={chat.time}
                />
              </div>
            ) : (
              <div key={index} className="flex justify-start">
                <IncomingChatItem
                  message={chat.content}
                  created_at={chat.time}
                />
              </div>
            );
          })
        ) : (
          <span>No messages</span>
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
        <div className="flex justify-end my-8">
          {/* {newMessage ? (
            <OutgoingChatItem message={newMessage} created_at={'10:00'} />
          ) : (
            ''
          )} */}
        </div>
      </div>
      <div className="relative bottom-5 w-full right-1">
        <div className=" flex justify-between">
          <div className="relative w-full items-center">
            <input
              type="text"
              name="message"
              id="message"
              value={newMessage}
              onChange={handleInputChange}
              onKeyDown={handleInputKeyPress}
              placeholder="Message..."
              className="px-5 pr-12 py-5 h-[56px] rounded-xl dark:bg-dark9 bg-gray-50  text-[14px] w-full focus:outline-none focus:ring-1 focus:ring-yellow-500 shadow-md dark:shadow-none focus:bg-[#FEBB1B14]"
            />
            <label
              htmlFor="image-upload"
              className="absolute right-5 bottom-4 flex h-8.5 w-8.5 cursor-pointer  items-center"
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
      <div ref={messagesEndRef} />
    </div>
  );
}
