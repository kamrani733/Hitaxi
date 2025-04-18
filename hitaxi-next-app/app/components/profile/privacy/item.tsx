'use client';

import { useTranslation } from 'react-i18next';

const Item = ({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) => {
  const { t } = useTranslation('profile');
  
  return (
    <div className="flex flex-col gap-[24px]">
      <h1 className="dark:text-[#E0E0E0] text-[#212121] text-[20px] font-[700]">
        {index + 1}. {question}
      </h1>
      <p className="text-[14px] font-[400] leading-[20px] dark:text-[#a8a8a8] text-[#424242]">
        {answer}
      </p>
    </div>
  );
};

export { Item };
