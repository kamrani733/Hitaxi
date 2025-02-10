import React, { FC, ChangeEvent } from 'react';

interface ChatInputProps {
  newMessage: string;
  setNewMessage: (message: string) => void;
  sendMessage: () => void;
  handleImageUpload: (event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

const ChatInput: FC<ChatInputProps> = ({
  newMessage,
  setNewMessage,
  sendMessage,
  handleImageUpload,
  disabled = false,
}) => (
  <div className="relative bottom-5 w-full right-1 dark:bg-dark bg-light p-4 flex items-center z-10">
    <div className="flex items-center w-full gap-4 justify-between">
      <input
        type="text"
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        onKeyPress={(e) => {
          if (e.key === 'Enter') sendMessage();
        }}
        className="px-5 pr-12 py-5 h-[56px] rounded-xl dark:bg-dark9 bg-gray-50 text-[14px] w-full focus:outline-none focus:ring-1 focus:ring-yellow-500 shadow-md dark:shadow-none focus:bg-[#FEBB1B14]"
        placeholder="Type a message..."
        disabled={disabled}
      />
      <input
        type="file"
        name="image-upload"
        id="image-upload"
        onChange={handleImageUpload}
        className="sr-only w-[80%]"
      />
      <button
        onClick={sendMessage}
        className="bg-primary text-sm text-dark2 font-bold p-4 rounded-3xl hover:bg-dark6"
        disabled={disabled}
      >
        Send
      </button>
    </div>
  </div>
);

export default ChatInput;
