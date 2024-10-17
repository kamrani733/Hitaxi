'use client';

import BackNav from '@/app/components/navbars/BackNav';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import notifications from '@/public/mock_data/notifications.json';
import NotificationItem from '@/app/components/items/NotificationItem';

export default function SpecialOffer() {
  const params = useParams();
  const router = useRouter();

  // Function to handle back navigation
  const handleBack = () => {
    router.push('/home'); // Navigate back to the home page
  };

  return (
    <div className="max-w-screen-sm w-full flex flex-col gap-y-4">
      <BackNav headerName="Special Offers" onClick={handleBack} />
      <ul className="flex-grow overflow-auto flex flex-col gap-4 mt-16 p-8">
        {notifications.map((notificationGroup) => (
          <li key={notificationGroup.id}>
            <NotificationItem
              date={notificationGroup.date}
              notifications={notificationGroup.notifications}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
