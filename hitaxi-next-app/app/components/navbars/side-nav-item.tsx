'use client';
import { useTranslation } from 'react-i18next';

type Props = {
  item: any;
  isSelected: boolean;
  onClick: () => void;
};

export default function SideNavItem({ item, isSelected, onClick }: Props) {
  const { t } = useTranslation('navBar');
  return (
    <button className="flex flex-col items-center gap-1 cursor-pointer text-[12px]" onClick={onClick}>
      {isSelected ? <item.SelectIcon /> : <item.Icon />}

      <div className={`text-${isSelected ? 'yellow-500' : 'gray-400'}`}>{t(item.name)}</div>
    </button>
  );
}
