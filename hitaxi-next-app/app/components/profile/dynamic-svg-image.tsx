import Image from 'next/image';

interface DynamicSvgImageProps {
  className?: string;
  src: string;
  alt?: string;
  width?: number;
  height?: number;
}

const DynamicSvgImage: React.FC<DynamicSvgImageProps> = ({
  className,
  src,
  alt = 'Dynamic SVG',
  width = 100,
  height = 100,
}) => (
  <Image
    className={className}
    src={src}
    alt={alt}
    width={width}
    height={height}
  />
);

export default DynamicSvgImage;
