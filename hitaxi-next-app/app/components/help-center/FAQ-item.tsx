'use client';

import MoreIcon from '@/public/svg/help/more-arrow.svg';
import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function FAQItem({
  Question,
  Answer,
  Type,
}: {
  Question: string;
  Answer: string;
  Type: string;
}) {
  const { t } = useTranslation('profile');
  const [isClose, setIsClose] = useState<boolean>(true);
  const [maxHeight, setMaxHeight] = useState<number>(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isOverflow, setIsOverflow] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const element = document.getElementById('question');
      if (element) {
        setIsOverflow(element.scrollHeight > element.clientHeight);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (contentRef.current) {
      setMaxHeight(contentRef.current.scrollHeight);
    }
  }, [isClose]);

  const CloseHandler = () => {
    setIsClose(!isClose);
  };

  // Try to translate the question and answer if they match any of our translation keys
  const translatedQuestion = t(Question) !== Question ? t(Question) : Question;
  const translatedAnswer = t(Answer) !== Answer ? t(Answer) : Answer;
  const translatedType = t(Type) !== Type ? t(Type) : Type;

  return (
    <div
      className={`w-full rounded-[20px] px-[24px] overflow-hidden shadow-customLight dark:shadow-none dark:bg-dark2 bg-[#FFFFFF] transition-all py-[24px]`}
    >
      <div
        onClick={CloseHandler}
        className="flex justify-between w-full h-fit items-center cursor-pointer"
      >
        <h1
          id="question"
          className={`text-[18px] leading-[1.2] ${isOverflow ? 'text-[14px] leading-[1.1]' : ''}`}
        >
          {translatedQuestion}
        </h1>
        <MoreIcon
          className={`transform ${isClose ? 'rotate-[0deg]' : 'rotate-[180deg]'} transition-all min-w-[24px]`}
        />
      </div>

      <div
        ref={contentRef}
        style={{
          maxHeight: isClose ? '0px' : `${maxHeight}px`,
        }}
        className={`w-full overflow-hidden transition-all duration-500 ease-in-out ${isClose === false && 'mt-[24px]'} `}
      >
        <span
          className={`w-full h-0 border dark:border-[#35383F] border-[#EEEEEE] block rounded-full ${isClose && 'hidden'}`}
        ></span>
        <p className="dark:text-[#F5F5F5] text-[14px] leading-[20px] font-[500] mt-[16px] text-[#424242]">
          {translatedAnswer}
        </p>
      </div>
    </div>
  );
}
