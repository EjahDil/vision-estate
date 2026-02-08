import clsx from "clsx";
import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

const Select = ({ label, className, children, ...props }: SelectProps) => (
  <label className="flex flex-col gap-2 text-sm text-muted">
    {label && <span>{label}</span>}
    <select
      className={clsx(
        "h-11 rounded-md border border-border bg-surface px-4 text-sm text-ink",
        "focus:border-primary focus:outline-none",
        className
      )}
      {...props}
    >
      {children}
    </select>
  </label>
);

export default Select;
