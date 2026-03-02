import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: Props) {
  return (
    <button
      className={clsx(
        "rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300",
        variant === "primary"
          ? "bg-gold text-black hover:bg-gold/85"
          : "border border-platinum/40 bg-white/5 text-platinum hover:bg-white/10",
        className
      )}
      {...props}
    />
  );
}
