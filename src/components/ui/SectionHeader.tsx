import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-mono font-medium uppercase tracking-[0.2em]",
          isDark
            ? "border-white/15 bg-white/5 text-[#93C5FD]"
            : "border-[#DBEAFE] bg-[#F5F8FF] text-[#2563EB]"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            isDark ? "bg-[#38BDF8]" : "bg-[#2563EB]"
          )}
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={cn(
          "mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]",
          isDark ? "text-white" : "text-[#081B45]"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-[17px]",
            isDark ? "text-[#CBD5E1]" : "text-[#64748B]"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
