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
      style={{ minWidth: width, maxWidth: width, minHeight: height, maxHeight: height }}
      className={`rounded-full object-cover ${extraClasses}`}
      src={src}
      alt={alt ?? ' '}
      quality={quality}
      width={width}
      height={height}
    />
  );
}
