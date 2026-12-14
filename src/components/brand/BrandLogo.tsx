import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  href?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: { width: 42, height: 26, textClass: "text-base", tagClass: "text-[9px]" },
  md: { width: 50, height: 31, textClass: "text-lg", tagClass: "text-[10px]" },
  lg: { width: 64, height: 39, textClass: "text-xl", tagClass: "text-[11px]" },
} as const;

export function BrandLogo({
  variant = "light",
  size = "md",
  showTagline = false,
  href = "/",
  className,
}: BrandLogoProps) {
  const dims = SIZE_MAP[size];

  const content = (
    <span className={cn("inline-flex items-center gap-3 select-none group", className)}>
      <span
        className={cn(
          "relative flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-[1.03]",
          variant === "dark" &&
            "bg-white/[0.06] px-2 py-1.5 ring-1 ring-white/10 shadow-[0_0_24px_rgba(37,99,235,0.28)]"
        )}
      >
        <Image
          src="/brand/infinity-rise-emblem.png"
          alt="Infinity Rise metallic infinity growth emblem"
          width={dims.width}
          height={dims.height}
          priority={size !== "lg"}
          className="h-auto w-auto object-contain"
          style={{ width: dims.width, height: "auto" }}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-extrabold tracking-[-0.03em]",
            dims.textClass,
            variant === "dark" ? "text-white" : "text-[#081B45]"
          )}
        >
          Infinity Rise
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 font-mono uppercase tracking-[0.2em]",
              dims.tagClass,
              variant === "dark" ? "text-[#93C5FD]" : "text-[#2563EB]"
            )}
          >
            Rise Without Limits.
          </span>
        )}
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      aria-label="Infinity Rise — Home"
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 rounded-xl"
    >
      {content}
    </Link>
  );
}
