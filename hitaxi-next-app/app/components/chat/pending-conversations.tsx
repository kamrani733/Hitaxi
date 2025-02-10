import { Conversation } from '@/app/core/types/conversation.type';
import { FC } from 'react';
interface PendingConversationModalProps {
  conversation: Conversation;
  onAccept: (conversationId: string) => void;
  onDismiss: (conversationId: string) => void;
}

export const PendingConversationModal: FC<PendingConversationModalProps> = ({ conversation, onAccept, onDismiss }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
    <div className="bg-white p-6 rounded-lg max-w-sm w-full">
      <h3 className="text-lg font-bold mb-4">New Chat Request</h3>
      <p className="mb-4">User ID: {conversation.participant1.fullName}</p>
      <div className="flex gap-4">
        <button
          onClick={() => onDismiss(conversation.id)}
          className="flex-1 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
        >
          Dismiss
        </button>
        <button
          onClick={() => onAccept(conversation.id)}
          className="flex-1 px-4 py-2 bg-primary text-white rounded hover:bg-yellow-600"
        >
          Accept
        </button>
      </div>
    </div>
  </div>
);
