import Image, { type StaticImageData } from "next/image";

// DXG brand icon (Shape/Produce/Support, Clarity/Control/Confidence) in an icon tile:
// primary 10% fill, white 10% stroke. Decorative: the title next to it names it.
const sizes = {
  sm: { tile: "size-12 rounded-xl", icon: "size-7" },
  md: { tile: "size-14 rounded-icon-tile", icon: "size-8" },
};

export default function BrandIconTile({
  icon,
  size = "md",
  className = "",
}: {
  icon: StaticImageData;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const s = sizes[size];
  return (
    <span
      className={`flex shrink-0 items-center justify-center border border-border bg-icon-tile ${s.tile} ${className}`}
    >
      <Image src={icon} alt="" className={s.icon} />
    </span>
  );
}
