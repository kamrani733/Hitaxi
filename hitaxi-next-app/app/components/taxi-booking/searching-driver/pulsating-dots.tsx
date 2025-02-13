'use client';

import { motion } from 'framer-motion';

const PulsatingDots = () => {
  return (
    <div className="flex items-center space-x-2">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-white rounded-full"
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1, 0.8],
          }}
          transition={{
            repeat: Infinity,
            duration: 1,
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
};

export { PulsatingDots };
