import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "inverse" | "onDark";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-sm hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-floating focus-visible:ring-accent",
  secondary:
    "bg-secondary text-white shadow-sm hover:-translate-y-0.5 hover:bg-secondary/90 focus-visible:ring-secondary",
  outline:
    "border border-border bg-surface text-[rgb(var(--color-text))] hover:-translate-y-0.5 hover:border-orange/40 hover:bg-orange-light/30",
  ghost: "text-primary hover:bg-orange/5",
  inverse:
    "bg-white text-primary shadow-sm hover:-translate-y-0.5 hover:bg-cream focus-visible:ring-white",
  onDark:
    "border border-white/25 bg-white/5 text-white hover:-translate-y-0.5 hover:bg-white/10 focus-visible:ring-white/50",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant = "primary", size = "md", type = "button", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:hover:translate-y-0",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
});
