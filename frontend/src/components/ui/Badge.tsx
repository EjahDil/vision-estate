import clsx from "clsx";

interface BadgeProps {
  label: string;
  tone?: "neutral" | "success" | "danger" | "accent";
}

const toneClasses = {
  neutral: "bg-surface text-muted border-border",
  success: "bg-success/10 text-success border-success/30",
  danger: "bg-danger/10 text-danger border-danger/30",
  accent: "bg-accent/20 text-ink border-accent/40"
};

const Badge = ({ label, tone = "neutral" }: BadgeProps) => (
  <span
    className={clsx(
      "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
      toneClasses[tone]
    )}
  >
    {label}
  </span>
);

export default Badge;
