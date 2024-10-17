'use client';

import BottomButtonBar from '@/app/components/layout/bottombuttonbar';
import BackNav from '@/app/components/navbars/BackNav';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import { parseISO, compareDesc } from 'date-fns';
import notifications from '@/public/mock_data/notifications.json';
import NotificationItem from '@/app/components/items/NotificationItem';

export default function Notif() {
  const params = useParams();
  const router = useRouter();

  // Function to handle back navigation
  const handleBack = () => {
    router.push('/home'); // Navigate back to the home page
  };

  // Sort notifications by date in descending order
  const sortedNotifications = notifications.sort((a, b) =>
    compareDesc(parseISO(a.date), parseISO(b.date))
  );

  return (
    <div className="max-w-screen-sm w-full flex flex-col gap-y-4">
      <BackNav headerName="Notification" onClick={handleBack} />
      <ul className="flex-grow overflow-auto flex flex-col gap-2 mt-16 p-8">
        {sortedNotifications.map((notificationGroup) => (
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
