import { Message } from './message.type';

export type PendingConversation = {
  senderId: string;
  receiverId: string;
  text: string;
};
type participant = {
  userName: string;
  fullName: string;
  profileImageUrl: string;
};

export type Conversation = {
  id: string;
  status: number;
  category: number;
  messages: Message[];
  participant1: participant;
  participant2: participant;
};

export type ConnectionStatus = 'searching' | 'connecting' | 'connected' | 'error';
