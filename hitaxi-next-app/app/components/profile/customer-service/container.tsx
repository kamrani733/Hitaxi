// src/components/chat/ChatContainer.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { useGetUser } from '@/app/core/services/hooks/profile/useUser';
import UserChat from './user-chat';
import CustomerServiceChat from './customer-service-chat';
import { useTranslation } from 'react-i18next';

const ChatContainer = () => {
  const { t } = useTranslation(['auth']);
  const { User, isLoading: isUserLoading } = useGetUser();
  const [isCustomerService, setIsCustomerService] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const CUSTOMER_SERVICE_ID = process.env.NEXT_PUBLIC_CUSTOMER_SERIVE_ID || 'c3927749-1e41-4bcf-adba-6259f34d9286';
  
  console.log(isCustomerService);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isUserLoading && User) {
      const customerServiceId = CUSTOMER_SERVICE_ID;
      setIsCustomerService(User.id === customerServiceId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [User, isUserLoading]);

  if (isUserLoading)
    return (
      <div className="text-light1 font-bold text-3xl bg-dark1 h-screen w-full max-w-screen-sm flex items-center justify-center">
        {isClient ? t('system.loading') : 'Loading...'}
      </div>
    );

  return isCustomerService ? <CustomerServiceChat /> : <UserChat />;
};

export default ChatContainer;
