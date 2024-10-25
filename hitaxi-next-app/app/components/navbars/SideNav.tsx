'use client';
import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import LocationInput from '../forms/locaion-input';
import SideNavItems from '@/app/components/navbars/SideNavItems';
import SideNavItem from '@/app/components/navbars/SideNavItem';
import { NAV_ITEMS } from '@/app/constants/navItems';

interface SideNavProps {
  showLocationInput?: boolean;
  showToggle?: boolean;
}

export default function SideNav({
  showLocationInput = true,
  showToggle = true,
}: SideNavProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const toggleNav = () => {
    setIsExpanded(!isExpanded);
  };

  const handleItemClick = (name: string, path: string) => {
    console.log(`Clicked item: ${name}, Navigating to: ${path}`);
    setSelectedItem(name);

    // Check if router.push is called
    router.push(path);
  };

  const handleFormSubmit = (destination: string) => {
    console.log(`Destination: ${destination}`);
  };

  const defaultHeight = (showToggle: boolean) => {
    return showToggle ? '8rem' : '4.5rem';
  };

  return (
    <div
      className="fixed bottom-0 max-w-screen-sm  gap-2 flex flex-col w-full rounded-3xl bg-black z-30 transition-all duration-300"
      style={{ height: isExpanded ? '10rem' : defaultHeight(showToggle) }} // Toggle height based on state
    >
      {showToggle && (
        <div
          className="w-10 h-1 mt-1 bg-gray-700 rounded-full mx-auto cursor-pointer mb-2"
          onClick={toggleNav}
        />
      )}

      {showLocationInput && <LocationInput onSubmit={handleFormSubmit} />}

      <SideNavItems>
        {NAV_ITEMS.map((item, index) => (
          <SideNavItem
            key={index}
            item={item}
            isSelected={pathname.includes(item.path)} // Check if the current path includes the item path
            onClick={() => handleItemClick(item.name, item.path)} // Pass the item name and path to handle navigation
          />
        ))}
      </SideNavItems>
    </div>
  );
}
