import React from 'react';

export default function Container() {
  return (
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
  );
}
