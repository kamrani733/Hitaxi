'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

type SlideData = {
  id: number;
  src: string;
  alt: string;
  caption: string;
};

export default function Container(): JSX.Element {
  const { t } = useTranslation('onboarding');

  const slides: SlideData[] = [
    {
      id: 1,
      src: '/svg/carousel-slide1.svg',
      alt: 'Slide 1',
      caption: t('We provide professional taxi services for you') || 'We provide professional taxi services for you',
    },
    {
      id: 2,
      src: '/svg/carousel-slide2.svg',
      alt: 'Slide 2',
      caption: t('Your satisfaction is our number one priority') || 'Your satisfaction is our number one priority',
    },
    {
      id: 3,
      src: '/svg/carousel-slide3.svg',
      alt: 'Slide 3',
      caption:
        t("Let's make your day great with HiTaxi right now!") || "Let's make your day great with HiTaxi right now!",
    },
  ];

  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [displayedText, setDisplayedText] = useState<string>('');

  const nextSlide = (): void => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const getStarted = () => {
    router.push('/login');
  };

  useEffect(() => {
    setDisplayedText('');
    const caption = slides[currentSlide].caption || '';
    if (!caption) return;

    let index = 0;
    const typingInterval = setInterval(() => {
      if (index < caption.length) {
        setDisplayedText(caption.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typingInterval);
      }
    }, 50);

    return () => clearInterval(typingInterval);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide]);

  const slideVariants = {
    initial: {
      opacity: 0,
      x: 50,
    },
    animate: {
      opacity: 1,
      x: 0,
      transition: {
        opacity: { duration: 0.5, ease: 'easeOut' },
        x: { duration: 0.5, ease: 'easeOut' },
      },
    },
    exit: {
      opacity: 0,
      x: -50,
      transition: {
        opacity: { duration: 0.5, ease: 'easeIn' },
        x: { duration: 0.5, ease: 'easeIn' },
      },
    },
  };

  const textVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.3,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <div className="flex flex-col h-screen justify-center py-6 sm:py-12 px-6 sm:px-12 space-y-8 sm:space-y-14">
      <div className="flex-grow flex flex-col justify-center items-center space-y-8 sm:space-y-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex justify-center max-w-60"
          >
            <Image
              src={slides[currentSlide].src}
              alt={slides[currentSlide].alt}
              width={300}
              height={249}
              layout="intrinsic"
              className="cursor-pointer"
            />
          </motion.div>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.h1
            key={`caption-${currentSlide}`}
            variants={textVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-center text-[40px] font-urbanist"
          >
            {displayedText}
          </motion.h1>
        </AnimatePresence>
      </div>
      <div className="flex flex-col justify-center items-center">
        {currentSlide < slides.length - 1 ? (
          <motion.button
            className="primary-btn"
            onClick={nextSlide}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {t('Next') || 'Next'}
          </motion.button>
        ) : (
          <motion.button
            className="primary-btn"
            onClick={getStarted}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {t('Get Started') || 'Get Started'}
          </motion.button>
        )}
      </div>
    </div>
  );
}
