import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "inverse" | "dark";
type Size = "md" | "lg";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

type Props = ButtonAsButton | ButtonAsLink;

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-semibold leading-none transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2";

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[1rem]",
  lg: "h-14 px-8 text-[1.0625rem]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-ink hover:bg-ink hover:text-accent focus-visible:outline-ink",
  ghost:
    "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-paper focus-visible:outline-ink",
  dark: "bg-ink text-accent hover:bg-graphite focus-visible:outline-ink",
  inverse:
    "bg-paper text-ink hover:bg-fog focus-visible:outline-paper",
};

export function Button(props: Props) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, sizes[size], variants[variant], className);

  if ("href" in props && props.href) {
    const { href, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    return (
      <Link
        href={href}
        className={classes}
        // Booking links go to Cal.com; open them in a new tab so the site stays open.
        {...(/^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener" } : {})}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } =
    props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
