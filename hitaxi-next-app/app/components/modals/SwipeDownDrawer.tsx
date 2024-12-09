'use client';

import {
  motion,
  useAnimate,
  useDragControls,
  useMotionValue,
} from 'framer-motion';

import { FC, ReactNode, useEffect } from 'react';

interface IProps {
  open: boolean;
  setOpen: (bool: boolean) => void;
  height?: number;
  children: ReactNode;
  type?: string;
}

const SwipeDownDrawer: FC<IProps> = ({
  open,
  setOpen,
  children,
  height,
  type,
}) => {
  const [scope, animate] = useAnimate();

  const y = useMotionValue(0);
  const controls = useDragControls();

  const handleClose = async () => {
    animate(scope.current, {
      opacity: [1, 0],
    });
    const yStart = typeof y.get() === 'number' ? y.get() : 0;

    await animate('#drawer', {
      y: [yStart, 500],
    });

    setOpen(false);
  };

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [open]);

  return (
    <>
      {open && (
        <motion.div
          ref={scope}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={handleClose}
          className={`fixed inset-0 z-50 ${type === 'AddAddress' ? '' : 'backdrop-blur-sm'}`}
        >
          <motion.div
            id="drawer"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{
              ease: 'easeInOut',
            }}
            className={`h-[${height}vh] absolute bottom-0  w-full overflow-hidden  rounded-t-3xl ${type === 'AddAddress' ? 'dark:bg-dark1 bg-white' : 'bg-white dark:bg-dark2'} `}
            style={{ y }}
            drag="y"
            dragControls={controls}
            onDragEnd={() => {
              if (y.get() >= 30) {
                handleClose();
              }
            }}
            dragListener={false}
            dragConstraints={{
              top: 0,
              bottom: 0,
            }}
            dragElastic={{
              top: 0,
              bottom: 0.5,
            }}
          >
            <div
              onPointerDown={(e) => {
                controls.start(e);
              }}
              className={`absolute left-0 right-0 top-0 z-10 flex w-full justify-center ${type === 'AddAddress' ? 'dark:bg-dark1 bg-white' : 'bg-white dark:bg-dark2'} pt-1 p-4`}
            >
              <button className="h-2 w-12  touch-none rounded-full bg-gray-600 "></button>
            </div>
            <div className="relative z-0 h-full overflow-y-auto p-4 pt-12">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};
export default SwipeDownDrawer;
