import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "soft";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  icon?: LucideIcon;
}

const variants: Record<Variant, string> = {
  primary: "bg-cherry text-white",
  soft: "bg-butter text-ink",
};

export function Button({
  variant = "primary",
  loading = false,
  icon: Icon,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-ink px-5 py-3.5 font-display text-lg font-bold shadow-[4px_4px_0_0_var(--color-ink)] transition-transform duration-100 active:translate-x-1 active:translate-y-1 active:shadow-none disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon size={20} aria-hidden />}
      {loading ? "A abrir o WhatsApp..." : children}
    </button>
  );
}
