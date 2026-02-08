import clsx from "clsx";
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = ({ label, className, ...props }: InputProps) => (
  <label className="flex flex-col gap-2 text-sm text-muted">
    {label && <span>{label}</span>}
    <input
      className={clsx(
        "h-11 rounded-md border border-border bg-surface px-4 text-sm text-ink",
        "focus:border-primary focus:outline-none",
        className
      )}
      {...props}
    />
  </label>
);

export default Input;
