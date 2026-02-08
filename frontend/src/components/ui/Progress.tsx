interface ProgressProps {
  value: number;
}

const Progress = ({ value }: ProgressProps) => (
  <div className="h-2 w-full rounded-full bg-border/60">
    <div
      className="h-2 rounded-full bg-primary"
      style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
    />
  </div>
);

export default Progress;
