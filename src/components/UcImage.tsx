import Image from "next/image";
import ucStack from "../../public/images/uc.png";

/** The UC stack picture (public/images/uc.png), used everywhere UC is shown. */
export default function UcImage({
  className = "",
  alt = "",
  sizes = "64px",
  priority = false,
}: {
  className?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={ucStack}
      alt={alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      className={`h-auto select-none object-contain ${className}`}
      draggable={false}
    />
  );
}
