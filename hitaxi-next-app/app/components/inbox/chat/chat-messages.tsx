import { customerServiceMessage } from '@/app/core/types/message.type';
import React from 'react';
import { useTranslation } from 'react-i18next';

interface ChatMessagesProps {
  messages: customerServiceMessage[];
  messagesEndRef: React.RefObject<HTMLDivElement>;
}

export default function ChatMessages({ messages, messagesEndRef }: ChatMessagesProps) {
  const { t } = useTranslation('inbox');

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: 'calc(100vh - 200px)' }}>
      {/* Fixed height */}
      {messages.map((message, index) => (
        <div
          key={index}
          className={`${
            message.type === 'outgoing' ? 'bg-primary text-dark2 self-end' : 'bg-dark3 text-white self-start'
          } p-4 rounded-lg relative max-w-sm shadow-md`}
          style={{
            alignSelf: message.type === 'outgoing' ? 'flex-end' : 'flex-start',
            borderRadius: message.type === 'outgoing' ? '20px 20px 0 20px' : '20px 20px 20px 0',
          }}
        >
          {message.content}
          <span className="absolute bottom-1 right-2 text-xs text-gray-400">{message.time}</span>
          {message.type === 'outgoing' && <span className="absolute bottom-1 left-2 text-xs text-green-400">✓</span>}
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}
