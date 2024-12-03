'use client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTranslation } from 'react-i18next';

type Props = {
  item: {
    name: string;
    icon: any; // Type for FontAwesomeIcon and other icons
    path: string; // Path for navigation
  };
  isSelected: boolean; // Whether the item is selected
  onClick: () => void; // Handle click events
};

export default function SideNavItem({ item, isSelected, onClick }: Props) {
  const { t } = useTranslation();
  return (
    <button
      className="flex flex-col items-center gap-1 cursor-pointer"
      onClick={onClick}
    >
      {item.name === 'Booking' ? (
        <item.icon
          className={`text-${isSelected ? 'yellow-500' : 'gray-400'}`}
        />
      ) : (
        <FontAwesomeIcon
          icon={item.icon}
          className={`text-${isSelected ? 'yellow-500' : 'gray-400'}`}
        />
      )}
      <div className={`text-sx text-${isSelected ? 'yellow-500' : 'gray-400'}`}>
        {t('common:' + item.name)}
      </div>
    </button>
  );
}
