import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline-dark" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "btn-infinity-gradient text-white shadow-[0_10px_28px_-10px_rgba(37,99,235,0.5)] border border-[#1D4ED8]/30",
  secondary:
    "bg-white text-[#081B45] border border-[#DBEAFE] shadow-[0_4px_16px_-6px_rgba(8,27,69,0.08)] hover:border-[#2563EB]/45 hover:bg-[#F5F8FF]",
  "outline-dark":
    "bg-white/5 text-white border border-white/20 hover:bg-white/10 hover:border-white/35",
  ghost:
    "bg-transparent text-[#081B45] hover:bg-[#F5F8FF] hover:text-[#2563EB]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs gap-1.5 rounded-full",
  md: "h-11 px-6 text-sm gap-2 rounded-full",
  lg: "h-12 px-7 text-sm sm:text-[15px] gap-2.5 rounded-full",
};

function getButtonClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string
) {
  return cn(
    "group inline-flex items-center justify-center font-semibold tracking-[-0.01em] transition-all duration-300 cursor-pointer disabled:opacity-55 disabled:pointer-events-none select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}

type ButtonAsButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLinkProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export function Button(props: ButtonAsButtonProps | ButtonAsLinkProps) {
  const {
    variant = "primary",
    size = "md",
    withArrow = false,
    className,
    children,
  } = props;

  const classes = getButtonClassName(variant, size, className);
  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if ("href" in props && typeof props.href === "string") {
    const {
      href,
      external,
      variant: _v,
      size: _s,
      withArrow: _w,
      className: _c,
      children: _ch,
      ...anchorRest
    } = props;
    void _v;
    void _s;
    void _w;
    void _c;
    void _ch;

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorRest}
        >
          {inner}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorRest}>
        {inner}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    withArrow: _w,
    className: _c,
    children: _ch,
    type = "button",
    ...buttonRest
  } = props;
  void _v;
  void _s;
  void _w;
  void _c;
  void _ch;

  return (
    <button type={type} className={classes} {...buttonRest}>
      {inner}
    </button>
  );
}
