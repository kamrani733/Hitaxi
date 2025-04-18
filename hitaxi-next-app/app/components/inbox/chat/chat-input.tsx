import React, { FC, ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';

interface ChatInputProps {
  newMessage: string;
  setNewMessage: (message: string) => void;
  sendMessage: () => void;
  handleImageUpload: (event: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  isSending: boolean;
  status?: string; // new prop: connection status
}

const ChatInput: FC<ChatInputProps> = ({
  newMessage,
  setNewMessage,
  sendMessage,
  handleImageUpload,
  disabled = false,
  isSending,
  status = 'Connected',
}) => {
  const { t } = useTranslation('inbox');

  return (
    <div className="relative bottom-0 w-full right-1 dark:bg-dark bg-light p-4 flex items-center z-10">
      <div className="flex items-center w-full gap-4 justify-between">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') sendMessage();
          }}
          className="px-5 pr-12 py-5 h-[56px] rounded-xl dark:bg-dark9 bg-gray-50 text-[14px] w-full focus:outline-none focus:ring-1 focus:ring-yellow-500 shadow-md dark:shadow-none focus:bg-[#FEBB1B14]"
          placeholder={status === 'connected' ? t('Type a message...') : t('Start a conversation...')}
          disabled={status !== 'connected'}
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
          className="bg-primary text-sm text-dark2 font-bold p-4 rounded-3xl hover:bg-dark6 disabled:opacity-50"
          disabled={disabled || isSending}
        >
          {isSending ? (
            <div className="animate-spin border-4 border-t-4 border-gray-200 w-4 h-4 rounded-full"></div>
          ) : status === 'connected' ? (
            t('Send')
          ) : (
            t('Start')
          )}
        </button>
      </div>
    </div>
  );
};

export default ChatInput;
