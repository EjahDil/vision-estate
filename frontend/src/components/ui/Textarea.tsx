import clsx from "clsx";
import type { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

const Textarea = ({ label, className, ...props }: TextareaProps) => (
  <label className="flex flex-col gap-2 text-sm text-muted">
    {label && <span>{label}</span>}
    <textarea
      className={clsx(
        "min-h-[120px] rounded-md border border-border bg-surface px-4 py-3 text-sm text-ink",
        "focus:border-primary focus:outline-none",
        className
      )}
      {...props}
    />
  </label>
);

export default Textarea;
