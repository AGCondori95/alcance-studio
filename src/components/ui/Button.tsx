import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn.ts";

type Variant = "primary" | "outline" | "ghost" | "white";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-primary hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]",
  outline: "border border-white/10 text-white hover:border-white/30",
  ghost: "text-slate-400 hover:text-white",
  white: "bg-white text-primary hover:bg-accent",
};

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "px-6 py-2.5 rounded-xl font-bold text-sm transition-all",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
