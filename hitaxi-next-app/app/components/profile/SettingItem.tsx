import DynamicSvgImage from './DynamicSvgImage';
import Link from 'next/link';
import ThemeSwitch from './ToggleSwitch';
import { useEffect } from 'react';

interface propTypes {
  OptionObj: OptionObjType;
}

type OptionObjType = {
  label: string;
  icon?: string;
  href?: string;
  type?: string;
  hideArrowIcon?: boolean;
};

export default function SettingItem({ OptionObj }: propTypes) {
  const handleToggle = (newState: boolean) => {
    if (newState) {
      localStorage.setItem('theme', 'dark');
      document.body.classList.add('dark');
    } else {
      localStorage.setItem('theme', 'light');
      document.body.classList.remove('dark');
    }
  };

  useEffect(() => {}, []);

  console.log(localStorage.getItem('theme'));

  return (
    <div
      className={`w-full h-[25px] flex justify-between items-center pl-2 ${OptionObj.type === 'toggle' ? ' ' : ' hover:scale-[1.01] transition-all '} cursor-pointer relative`}
    >
      <div className="flex gap-[16px] w-fit items-center">
        <DynamicSvgImage
          src={`svg/setting/${OptionObj.icon}`}
          alt="Example SVG"
          width={24}
          height={24}
        />
        <span className={`${OptionObj.type === 'logout' && 'text-[#F75555]'}`}>
          {OptionObj.label}
        </span>
      </div>

      <div className="flex gap-[16px]">
        {OptionObj.type === 'select' ? <span>English (US)</span> : null}
        {OptionObj.type === 'toggle' ? (
          <ThemeSwitch
            initialState={localStorage.getItem('theme') === 'dark' && true}
            onToggle={handleToggle}
          />
        ) : null}
        {OptionObj.hideArrowIcon ? null : (
          <DynamicSvgImage
            src={`svg/setting/profile-arrow.svg`}
            alt="Example SVG"
            width={18}
            height={18}
          />
        )}
      </div>

      {OptionObj.href ? (
        <Link className="absolute w-full h-full" href={OptionObj.href}></Link>
      ) : null}
    </div>
  );
}
