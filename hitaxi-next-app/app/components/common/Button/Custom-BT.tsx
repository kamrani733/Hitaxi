import Link from 'next/link';

export default function CustomBT({
  title,
  onclick,
  link,
  className,
  style,
}: {
  title: string;
  onclick?: () => void;
  link?: string;
  className?: string;
  style?: any;
}) {
  return (
    <button
      onClick={onclick}
      className={`bg-primary relative w-full mt-[40px] h-[58px] flex justify-center items-center text-dark3 cursor-pointer hover:scale-[1.01] transition-all rounded-[100px] font-[700] shadow-custom ${className}`}
      style={style}
    >
      {title}
      {link ? (
        <Link className="absolute w-full h-full top-0" href={link}></Link>
      ) : null}
    </button>
  );
}
