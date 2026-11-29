import type { Metadata, Viewport } from "next";
import { Josefin_Sans } from "next/font/google";
import MotionProvider from "@/component/motion/MotionProvider";
import { allowIndexing } from "@/config/site";
import "./globals.css";

// Brand typeface (Figma "DXG Live" styles use Medium 500 + SemiBold 600).
const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const description =
  "Audiovisual production for conferences, general sessions and hybrid events nationwide — led by producers, built for planners.";

export const metadata: Metadata = {
  // Used to build absolute URLs (Open Graph image etc). Override per environment.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://dxg-website-v3.vercel.app"),
  title: {
    default: "DXG — Digital Xperience Group | Event Production & AV",
    template: "%s | DXG",
  },
  description,
  applicationName: "Digital Xperience Group",
  robots: allowIndexing
    ? { index: true, follow: true }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "website",
    siteName: "Digital Xperience Group",
    title: "DXG — Led by Producers. Built for Planners.",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "DXG — Led by Producers. Built for Planners.",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#080d12",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${josefinSans.variable} h-full antialiased`}>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) inject attributes on <body> */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
