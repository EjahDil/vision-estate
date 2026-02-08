import clsx from "clsx";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "accent";

type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary text-white hover:brightness-110",
  secondary: "bg-card text-ink border border-border hover:border-primary/60",
  outline: "border border-border text-ink hover:border-primary/60",
  ghost: "text-ink hover:bg-card/70",
  accent: "bg-accent text-ink hover:brightness-105"
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-sm"
};

interface LinkButtonProps {
  to: string;
  label: string;
  variant?: Variant;
  size?: Size;
  className?: string;
}

const LinkButton = ({ to, label, variant = "primary", size = "md", className }: LinkButtonProps) => (
  <Link
    to={to}
    className={clsx(
      "inline-flex items-center justify-center rounded-md font-semibold transition",
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
      variantClasses[variant],
      sizeClasses[size],
      className
    )}
  >
    {label}
  </Link>
);

export default LinkButton;
