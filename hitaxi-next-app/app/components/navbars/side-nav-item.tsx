'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

type Props = {
  item: {
    name: string;
    Icon: React.ComponentType;
    SelectIcon: React.ComponentType;
  };
  isSelected: boolean;
  onClick: () => void;
};

export default function SideNavItem({ item, isSelected, onClick }: Props) {
  const { t } = useTranslation('navBar');

  const containerVariants = {
    selected: {
      scale: 1.1,
      transition: { duration: 0.2, ease: 'easeOut' },
    },
    unselected: {
      scale: 1,
      transition: { duration: 0.2, ease: 'easeOut' },
    },
  };

  return (
    <motion.button
      className="flex flex-col items-center gap-1 cursor-pointer text-[12px] p-2"
      onClick={onClick}
      variants={containerVariants}
      animate={isSelected ? 'selected' : 'unselected'}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        key={isSelected ? 'selected' : 'unselected'}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ duration: 0.2 }}
      >
        {isSelected ? <item.SelectIcon /> : <item.Icon />}
      </motion.div>

      <motion.div
        className={`relative ${isSelected ? 'text-yellow-500' : 'text-gray-400'}`}
        animate={{ color: isSelected ? '#EAB308' : '#9CA3AF' }}
        transition={{ duration: 0.2 }}
      >
        {t(item.name)}
      </motion.div>
    </motion.button>
  );
}
