'use client';

import Navbar from '@/app/components/layout/navbar';
import TransactionData from '@/app/config/mock/walle-history.json';
import TransactionItem from '@/app/components/items/transaction-item';
import { useTranslation } from 'react-i18next';

export default function TransactionHistory(): JSX.Element {
  const { t } = useTranslation('wallet');
  
  return (
    <div className="relative p-6 w-full flex flex-col flex-grow">
      <Navbar title={t('Transaction History')} hasChildNode={true} searchEnable={true} />
      {TransactionData.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          name={transaction.name}
          avatarUrl={transaction.avatarUrl}
          date={transaction.date}
          time={transaction.time}
          type={transaction.type}
          amount={transaction.amount}
        />
      ))}
    </div>
  );
}
