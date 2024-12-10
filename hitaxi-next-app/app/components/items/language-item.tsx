import React from 'react';

export default function LanguageItem({
  id,
  title,
  selected,
}: {
  id: number;
  title: string;
  selected: boolean | undefined;
}) {
  return (
    <label htmlFor={`input_${id}`} className="cursor-pointer">
      <div className="flex justify-between">
        <h2 className="text-[18px] ">{title}</h2>
        <input
          id={`input_${id}`}
          type="radio"
          name="lang"
          className="accent-primary w-[20px] cursor-pointer"
          defaultChecked={selected}
        />
      </div>
    </label>
  );
}
