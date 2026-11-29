import Image from "next/image";
import Link from "next/link";
import logo from "@/public/assets/logo/dxg-logo.png";
import { siteName } from "@/config/site";

type LogoProps = {
  onClick?: () => void;
  className?: string;
};

/**
 * Brand logo.
 * - `unoptimized`: serves the original PNG byte-for-byte (no re-encode at quality 75).
 * - Never rendered wider than the file's native width, so it is never upscaled.
 *   For a sharper logo on retina screens, replace the file with an SVG or a 3x PNG.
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
