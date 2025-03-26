export type Participant = {
  userName: string;
  fullName: string;
  profileImageUrl: string;
};

export type Chats = {
  id: string;
  participant1: Participant;
  participant2: Participant;
  lastMessage: string;
  status: number;
  updatedAt: string;
  category: number;
};
