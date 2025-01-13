'use client';

type Props = {
  item: any;
  isSelected: boolean; // Whether the item is selected
  onClick: () => void; // Handle click events
};

export default function SideNavItem({ item, isSelected, onClick }: Props) {
  return (
    <button
      className="flex flex-col items-center gap-1 cursor-pointer text-[12px]"
      onClick={onClick}
    >
      {isSelected ? <item.SelectIcon /> : <item.Icon />}

      <div className={`text-${isSelected ? 'yellow-500' : 'gray-400'}`}>
        {item.name}
      </div>
    </button>
  );
}
