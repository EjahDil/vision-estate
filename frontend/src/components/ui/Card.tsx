import clsx from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className }: CardProps) => (
  <div className={clsx("rounded-lg border border-border bg-card shadow-soft", className)}>{children}</div>
);

export default Card;
