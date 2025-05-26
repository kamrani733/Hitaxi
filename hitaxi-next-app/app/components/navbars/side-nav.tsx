'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import SideNavItems from '@/app/components/navbars/side-nav-items';
import SideNavItem from '@/app/components/navbars/side-nav-item';
import { NAV_ITEMS_User, NAV_ITEMS_Driver } from '@/app/core/constants/navItems';
import { getItem } from '@/app/core/utils/storage.service';
import { NAVBAR_STYLE } from '@/app/config/config';

export default function SideNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const handleItemClick = (name: string, path: string) => {
    setSelectedItem(name);
    router.push(path);
  };

  return (
    <div
      className={`fixed bottom-0 max-w-screen-sm gap-2 flex flex-col w-full ${NAVBAR_STYLE === 'blur' && 'bg-white dark:bg-transparent backdrop-blur-[30px] bg-opacity-20'} ${NAVBAR_STYLE === 'default' && 'dark:bg-dark2 bg-white'} z-100 transition-all duration-300`}
      style={{ height: '4.5rem' }}
    >
      <SideNavItems>
        {(getItem('isDriver') ? NAV_ITEMS_Driver : NAV_ITEMS_User).map((item, index) => (
          <SideNavItem
            key={index}
            item={item}
            isSelected={pathname.includes(item.selected ? item.selected : item.path)}
            onClick={() => handleItemClick(item.name, item.path)}
          />
        ))}
      </SideNavItems>
    </div>
  );
}
