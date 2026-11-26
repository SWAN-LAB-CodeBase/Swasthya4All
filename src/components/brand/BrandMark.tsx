import Image from "next/image";

export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <Image
      src="/images/swasthya4all.png"
      alt="Swasthya4All"
      height={size}
      width={size}
      priority
      style={{ height: `${size}px`, width: "auto" }}
    />
  );
}
