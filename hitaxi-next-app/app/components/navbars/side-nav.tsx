'use client';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import SideNavItems from '@/app/components/navbars/side-nav-items';
import SideNavItem from '@/app/components/navbars/side-nav-item';
import { NAV_ITEMS_User, NAV_ITEMS_Driver } from '@/app/core/constants/navItems';
import { getItem } from '@/app/core/utils/storage.service';

export default function SideNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const handleItemClick = (name: string, path: string) => {
    console.log(`Clicked item: ${name}, Navigating to: ${path}`);
    setSelectedItem(name);

    // Check if router.push is called
    router.push(path);
  };

  return (
    <div
      className="fixed bottom-0 max-w-screen-sm  gap-2 flex flex-col w-full bg-white dark:bg-transparent backdrop-blur-[30px] bg-opacity-20 z-100 transition-all duration-300 "
      style={{ height: '4.5rem' }} // Toggle height based on state
    >
      <SideNavItems>
        {(getItem('isDriver') ? NAV_ITEMS_Driver : NAV_ITEMS_User).map((item, index) => (
          <SideNavItem
            key={index}
            item={item}
            isSelected={pathname.includes(item.selected ? item.selected : item.path)} // Check if the current path includes the item path
            onClick={() => handleItemClick(item.name, item.path)} // Pass the item name and path to handle navigation
          />
        ))}
      </SideNavItems>
    </div>
  );
}
