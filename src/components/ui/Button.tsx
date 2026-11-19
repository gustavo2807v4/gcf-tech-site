import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 ease-out-expo focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-60 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-electric text-white shadow-[0_0_0_1px_rgb(78_163_255/0.4)_inset,0_10px_30px_-10px_rgb(8_123_250/0.7)] hover:bg-[#1a87ff] hover:shadow-[0_0_0_1px_rgb(78_163_255/0.6)_inset,0_14px_40px_-10px_rgb(8_123_250/0.9)] active:scale-[0.98]",
  secondary:
    "border border-silver/20 bg-white/[0.03] text-snow backdrop-blur hover:border-silver/40 hover:bg-white/[0.07] active:scale-[0.98]",
  ghost: "text-silver hover:text-snow",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem] sm:h-13 sm:px-7",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

export function ButtonLink({ href, children, variant = "primary", size = "md", className = "", external, ariaLabel }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonClasses(variant, size, className)}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
