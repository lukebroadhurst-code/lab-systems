import { cn } from "@/lib/cn";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  width?: "wide" | "narrow";
  as?: "div" | "section" | "main" | "header" | "footer" | "article";
};

export function Container({
  width = "wide",
  as: Tag = "div",
  className,
  children,
  ...rest
}: Props) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full px-5",
        width === "wide" ? "max-w-[1280px] md:px-8 lg:px-12" : "max-w-[760px]",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
