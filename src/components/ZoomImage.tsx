import Image from "next/image";

interface ZoomImageProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

// fill image inside an overflow-hidden box that zooms gently on hover (see `.zoom` in style.scss)
const ZoomImage: React.FC<ZoomImageProps> = ({
  src,
  alt,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  className = "",
  imgClassName = "",
}) => (
  <div className={`zoom relative ${className}`}>
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
  </div>
);

export default ZoomImage;
