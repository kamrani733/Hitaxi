import Image from 'next/image';

type PropsType = {
  src: string;
  alt?: string;
  extraClasses?: string;
  quality?: number;
  width: number;
  height: number;
};

export default function AvatarImg({ src, alt, quality, width, height, extraClasses }: PropsType) {
  return (
    <Image
      className={`rounded-full min-w-[${width}px] min-h-[${height}px] max-w-[${width}px] max-h-[${height}px] object-cover ${extraClasses}`}
      src={src}
      alt={alt ?? ' '}
      quality={quality}
      width={width}
      height={height}
    />
  );
}
