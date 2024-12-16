'use client';

import Image from 'next/image';

export const PromoCard = ({
  title,
  description,
  status,
  img,
  id,
  handleSelectPromo,
}: {
  title: string;
  description: string;
  status?: boolean;
  img: string;
  id: string;
  handleSelectPromo: (
    title: string,
    id: string,
    description: string,
    img: string
  ) => void; // Update function type
}) => {
  return (
    <label
      htmlFor={`input_${id.toString()}`}
      className="cursor-pointer"
      onClick={() => handleSelectPromo(title, description, img, id)} // Pass dynamic values
    >
      <div className="w-full h-[80px] dark:bg-dark2 bg-[#FAFAFA] rounded-[12px] flex px-[20px] py-[18px] justify-between items-center">
        <div className="flex items-center gap-[12px]">
          <Image src={img} width={50} height={50} alt="" />
          <div>
            <p className="text-[18px]">{title}</p>
            <p className="text-[14px]">{description}</p>
          </div>
        </div>

        <div className="flex gap-[12px] items-center">
          <input
            id={`input_${id.toString()}`}
            type="radio"
            name="lang"
            className="accent-primary w-[20px] h-[20px] cursor-pointer"
            defaultChecked={true}
          />
        </div>
      </div>
    </label>
  );
};
