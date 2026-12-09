import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline";
type Size = "xs" | "sm" | "md" | "lg" | "xl";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /** trailing → arrow that nudges right on hover */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/*
 * Hover (idea from the Figma prototype, taken further):
 *  - a curved fill rises from the bottom,
 *  - the label rolls up and a copy rolls in from below,
 *  - text/border swap colour as the fill arrives,
 *  - the arrow nudges right.
 * Prototype colours: primary → brand-blue fill + white label; outline → primary border/label
 * over a soft primary tint (keeps it clearly secondary to the primary button).
 */
const variants: Record<Variant, { base: string; fill: string }> = {
  primary: {
    base: "bg-primary text-primary-foreground shadow-glow hover:text-foreground focus-visible:text-foreground",
    fill: "bg-brand-blue",
  },
  outline: {
    base: "border border-outline-button text-foreground hover:border-primary hover:text-primary focus-visible:border-primary focus-visible:text-primary",
    fill: "bg-primary/15",
  },
};

const sizes: Record<Size, string> = {
  xs: "h-9 px-5 type-button-s",
  sm: "h-10 px-8 type-button-s",
  md: "h-12 px-6 type-button-s",
  lg: "h-14 px-7 type-button-l",
  /** headline CTA (strategy banner): taller, wider, larger label */
  xl: "h-16 px-10 type-button-l text-lg md:h-[72px] md:px-12 md:text-xl",
};

const ease = "duration-500 ease-out-expo motion-reduce:transition-none";

export default function Button(props: ButtonProps) {
  const { variant = "primary", size = "lg", arrow = false, className = "", children, ...rest } = props;
  const v = variants[variant];

  const classes = `group/btn relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full whitespace-nowrap transition-[color,border-color] ${ease} disabled:pointer-events-none disabled:opacity-60 ${v.base} ${sizes[size]} ${className}`;

  const inner = (
    <>
      {/* rising fill — taller than the button with a curved top edge */}
      <span
        aria-hidden="true"
        className={`absolute -inset-x-3 top-full -z-10 h-[170%] rounded-[50%_50%_0_0/45%_45%_0_0] transition-transform ${ease} group-hover/btn:-translate-y-full group-focus-visible/btn:-translate-y-full ${v.fill}`}
      />

      {/* rolling label */}
      <span className="relative block overflow-hidden">
        <span className={`block transition-transform ${ease} group-hover/btn:-translate-y-full group-focus-visible/btn:-translate-y-full`}>
          {children}
        </span>
        <span
          aria-hidden="true"
          className={`absolute inset-0 block translate-y-full transition-transform ${ease} group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0`}
        >
          {children}
        </span>
      </span>

      {arrow && (
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className={`size-4 shrink-0 transition-transform ${ease} group-hover/btn:translate-x-1`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      )}
    </>
  );

  if (props.href !== undefined) {
    const { href, ...linkRest } = rest as Omit<ButtonAsLink, keyof CommonProps>;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {inner}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = rest as Omit<ButtonAsButton, keyof CommonProps>;
  return (
    <button type={type} className={classes} {...buttonRest}>
      {inner}
    </button>
  );
}
