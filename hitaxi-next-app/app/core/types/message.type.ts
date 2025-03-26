export type Message = {
  senderId: string;
  messageContent: string;
  sentAt: string;
  isRead: boolean;
};

export type tripMessage = {
  id: string;
  type: 'incoming' | 'outgoing';
  senderId: string;
  isRead: boolean;
  time: number;
  messageContent: string;
  sentAt: string;
  status: 'pending' | 'sent' | 'failed';
};
export type customerServiceMessage = {
  id: string;
  type: 'incoming' | 'outgoing';
  senderId: string;
  isRead: boolean;
  time: number;
  content: string;
  sentAt: string;
  status: 'pending' | 'sent' | 'failed';
};

export type messageToShow = {
  id: string;
  type: 'incoming' | 'outgoing';
  senderId: string;
  rawTime: Number;
  isRead: boolean;
  time: string;
  content: string;
  sentAt: string;
  status: 'pending' | 'sent' | 'failed';
};
