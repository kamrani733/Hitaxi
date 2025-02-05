import Link from 'next/link';

export default function CustomBT({
  title,
  onclick,
  link,
  className,
  style,
  disabled = false,  
}: {
  title: any;
  onclick?: () => void;
  link?: string;
  className?: string;
  style?: any;
  disabled?: boolean; // تعریف prop جدید
}) {
  return (
    <button
      onClick={!disabled ? onclick : undefined}  
      className={`bg-primary relative w-full mt-[40px] h-[58px] flex justify-center items-center text-dark3 ${
        disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-[1.01]'
      } transition-all rounded-[100px] font-[700] shadow-custom ${className}`}
      style={style}
      disabled={disabled}  
    >
      {title}
      {link && !disabled ? (  
        <Link className="absolute w-full h-full top-0" href={link}></Link>
      ) : null}
    </button>
  );
}