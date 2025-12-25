import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

export function Button({
  className,
  variant = "secondary",
  size = "md",
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-hanwha-orange text-white hover:opacity-90",
    secondary: "bg-white text-slateink-700 border border-slate-200 hover:border-slate-300",
    ghost: "bg-transparent text-slateink-600 hover:text-slateink-900"
  };

  const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm"
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
