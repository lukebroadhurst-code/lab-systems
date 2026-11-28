// Was a fade-and-rise on scroll. Fading sections in on scroll is one of the
// best-known signs of a generated site, so content is simply there now.
type Props = React.HTMLAttributes<HTMLDivElement> & {
  delay?: number;
};

export function MotionIn({ delay: _delay, children, ...rest }: Props) {
  return <div {...rest}>{children}</div>;
}
