import Image from "next/image";
import Link from "next/link";
import logo from "@/public/assets/logo/dxg-logo-hd.png";
import { siteName } from "@/config/site";

type LogoProps = {
  onClick?: () => void;
  className?: string;
};

/**
 * Brand logo.
 * - `dxg-logo-hd.png` is 348px wide (4x the 87px display size) with true transparency,
 *   extracted from the brand artwork in app/opengraph-image.jpg — sharp on retina/4K.
 * - `unoptimized`: serves the PNG byte-for-byte (no lossy re-encode).
 */
export default function Logo({ onClick, className = "" }: LogoProps) {
  return (
    <Link href="/" onClick={onClick} aria-label={`${siteName} — home`} className={`inline-flex shrink-0 ${className}`}>
      <Image
        src={logo}
        alt={siteName}
        unoptimized
        loading="eager"
        draggable={false}
        className="h-auto w-[72px] select-none md:w-[87px]"
      />
    </Link>
  );
}
