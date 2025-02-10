// src/components/chat/ChatContainer.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { useGetUser } from '@/app/hooks/useUser';
import UserChat from './user-chat';
import CustomerServiceChat from './customer-service-chat';

const ChatContainer = () => {
  const { User, isLoading: isUserLoading } = useGetUser();
  const [isCustomerService, setIsCustomerService] = useState(false);

  useEffect(() => {
    if (!isUserLoading && User) {
      const customerServiceId = process.env.NEXT_PUBLIC_CUSTOMER_SERVICE_ID || '3312b8f8-3ea6-46a6-8aeb-c1e3b328d375';
      setIsCustomerService(User.id === customerServiceId);
    }
  }, [User, isUserLoading]);

  if (isUserLoading) return <div>Loading chat...</div>;

  return isCustomerService ? <CustomerServiceChat /> : <UserChat />;
};

export default ChatContainer;
