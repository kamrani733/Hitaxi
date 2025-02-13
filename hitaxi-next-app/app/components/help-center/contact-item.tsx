import Link from 'next/link';

export const ContactItem = ({
  title,
  icon,
  link,
}: {
  title: string;
  icon: JSX.Element;
  link: string;
}) => {
  return (
    <div
      className={`w-full relative rounded-[20px] px-[24px] overflow-hidden shadow-customLight dark:shadow-none dark:bg-dark2 bg-[#FFFFFF] flex justify-start items-center gap-[16px] transition-all py-[24px] cursor-pointer`}
    >
      {icon}
      <h3 className="text-[18px]">{title}</h3>
      <Link className="absolute top-0 w-full h-full" href={link}></Link>
    </div>
  );
};
