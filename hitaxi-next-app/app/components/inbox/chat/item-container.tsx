import React from 'react';
import Link from 'next/link';
import ChatItem from '../../items/chat-item';
import useGetChats from '@/app/core/services/hooks/trip/useGetChats';
import LoadingHistory from '../../common/loading/loading-history';
import { Chats, Participant } from '@/app/core/types/inbox.type';
import { useTranslation } from 'react-i18next';

export default function ItemsContainer({ id, type }: { id: string; type: 'support' | 'general' }) {
  const { t } = useTranslation('inbox');
  const currentPage = 1;
  const pageSize = 10;
  const category = type === 'general' ? 5 : 0;
  console.log('category', category);

  const { Chats, isLoading, isRefetching } = useGetChats(currentPage, pageSize, category);
  const filteredChats = Chats?.data.conversations.filter((chat: Chats) => chat.lastMessage !== 'No messages yet');

  const CompareId = ({
    participant2,
    participant1,
    userId,
  }: {
    participant1: Participant;
    participant2: Participant;
    userId: string;
  }) => {
    if (participant1.userName === userId) {
      return participant2;
    }
    if (participant2.userName === userId) {
      return participant1;
    }
    return null;
  };

  if (isLoading) return <LoadingHistory title={t('Loading Chat History')} />;

  return (
    <>
      {Chats && Chats.data.conversations.length > 0 && filteredChats.length > 0 ? (
        filteredChats.map((chat: Chats) => {
          const participant = CompareId({
            participant1: chat.participant1,
            participant2: chat.participant2,
            userId: id,
          });
          const lastUpdate = new Date(chat.updatedAt);
          if (participant == null || !chat.lastMessage) return null;
          return (
            <Link key={chat.id} href={`/general-chat/chatdetail?id=${chat.id}`}>
              <ChatItem
                name={participant.fullName}
                message={chat.lastMessage}
                avatarUrl={participant.profileImageUrl}
                unreadCount={0}
                lastMessageTime={lastUpdate.toLocaleString()}
              />
            </Link>
          );
        })
      ) : (
        <h2 className="text-[20px] text-center mt-[100px]">{t("You don't have any Chat yet !")}</h2>
      )}
    </>
  );
}
