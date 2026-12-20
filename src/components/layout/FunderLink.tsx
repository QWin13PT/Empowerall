import Image from "next/image";

type FunderLinkProps = {
  href: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function FunderLink({ href, src, alt, width, height }: FunderLinkProps) {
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
        sizes="16rem"
        className="h-funding-logo w-auto max-w-full object-contain"
      />
    </a>
  );
}
