// src/components/chat/ChatContainer.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import UserChat from '@/app/components/chat/user-chat';
import CustomerServiceChat from '@/app/components/chat/customer-service-chat';

const ChatContainer = () => {
  const { User, isLoading: isUserLoading } = useGetUser();
  const [isCustomerService, setIsCustomerService] = useState(false);
  const CUSTOMER_SERVICE_ID = process.env.NEXT_PUBLIC_CUSTOMER_SERIVE_ID || 'c3927749-1e41-4bcf-adba-6259f34d9286';
  console.log(isCustomerService);
  useEffect(() => {
    if (!isUserLoading && User) {
      const customerServiceId = CUSTOMER_SERVICE_ID;
      setIsCustomerService(User.id === customerServiceId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [User, isUserLoading]);

  if (isUserLoading) return <div className="max-w-screen-sm w-full h-screen">Loading chat...</div>;

  return isCustomerService ? <CustomerServiceChat /> : <UserChat />;
};

export default ChatContainer;
