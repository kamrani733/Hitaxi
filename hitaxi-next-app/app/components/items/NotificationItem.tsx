'use client';

import Image from 'next/image';
import { format, parseISO, isToday, isYesterday } from 'date-fns';

type Notification = {
  icon: string;
  title: string;
  description: string;
};

type NotificationProp = {
  date: string;
  notifications: Notification[];
};

export default function NotificationItem({
  date,
  notifications,
}: NotificationProp) {
  const formattedDate = () => {
    const parsedDate = parseISO(date);
    if (isToday(parsedDate)) {
      return 'Today';
    } else if (isYesterday(parsedDate)) {
      return 'Yesterday';
    } else {
      return format(parsedDate, 'MMMM d, yyyy');
    }
  };

  return (
    <div className="max-w-screen-sm w-full notification-group flex flex-col gap-4">
      <h2 className="text-sm font-bold">{formattedDate()}</h2>
      <ul className="max-w-screen-sm w-full flex flex-col gap-4">
        {notifications.map((notification, index) => (
          <li
            key={index}
            className="notification-item rounded-lg flex items-center bg-light2 dark:bg-dark2 p-4"
          >
            <Image
              src={notification.icon}
              alt={`${notification.title} icon`}
              width={40}
              height={40}
              className="w-10 h-10 mr-4"
            />
            <div>
              <h3 className="text-sm mb-1">{notification.title}</h3>
              <p className="text-sml text-dark6">{notification.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
