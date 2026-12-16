import Image from "next/image";
import type { FunderLogoSize } from "@/content/funding";
import { cn } from "@/lib/cn";

const logoHeightClassName = {
  xl: "h-funding-logo-xl",
  lg: "h-funding-logo-lg",
  md: "h-funding-logo-md",
  sm: "h-funding-logo-sm",
} as const satisfies Record<FunderLogoSize, string>;

type FunderLinkProps = {
  href: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  size: FunderLogoSize;
};

export function FunderLink({
  href,
  src,
  alt,
  width,
  height,
  size,
}: FunderLinkProps) {
  return (
    <a
      href={href}
      rel="noopener noreferrer"
      target="_blank"
      className="duration-fast active:scale-press inline-flex max-w-full transition-[opacity,transform] ease-out hover:opacity-80"
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="24rem"
        className={cn(
          "w-auto max-w-full object-contain",
          logoHeightClassName[size],
        )}
      />
    </a>
  );
}
