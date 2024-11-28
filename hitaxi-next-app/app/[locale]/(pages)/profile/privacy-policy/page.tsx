import Navbar from '@/app/components/layout/navbar';

import Data from '@/app/config/mock/Privacy.json';

const Item = ({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) => {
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

export default function page() {
  return (
    <div>
      <Navbar title="Privacy Policy" titleClassName="mt-1" hasChildNode />
      <div className="flex flex-col gap-[24px] mt-[24px]">
        {Data.map((item, index) => (
          <Item
            key={index}
            question={item.question}
            answer={item.answer}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
