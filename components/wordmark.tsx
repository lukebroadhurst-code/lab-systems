import Link from "next/link";
import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  href?: string;
  size?: "sm" | "md" | "lg";
  tone?: "ink" | "paper";
};

const sizes = {
  sm: { mark: 22, text: "text-[18px]" },
  md: { mark: 28, text: "text-[23px]" },
  lg: { mark: 40, text: "text-[32px]" },
};

// The mark: a board of four tiles, one taken (yellow). Below 48px the "lab" label drops out.
export function Mark({ size = 28, tone = "ink" }: { size?: number; tone?: "ink" | "paper" }) {
  const fill = tone === "ink" ? "var(--color-ink)" : "var(--color-paper)";
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden focusable="false">
      <rect width="54" height="54" fill={fill} />
      <rect x="66" width="54" height="54" fill="var(--color-accent)" />
      <rect y="66" width="54" height="54" fill={fill} />
      <rect x="66" y="66" width="54" height="54" fill={fill} />
    </svg>
  );
}

export function Wordmark({ className, href = "/", size = "md", tone = "ink" }: Props) {
  const s = sizes[size];
  const content = (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 leading-none",
        tone === "ink" ? "text-ink" : "text-paper",
        className,
      )}
    >
      <Mark size={s.mark} tone={tone} />
      <span className={cn("font-serif font-bold lowercase tracking-[-0.04em] translate-y-[2px]", s.text)}>
        lab systems
      </span>
    </span>
  );

  if (!href) return content;
  return (
    <Link href={href} className="inline-block" aria-label="LAB Systems, home">
      {content}
    </Link>
  );
}
