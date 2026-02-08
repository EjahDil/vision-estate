import Card from "./Card";

interface StatCardProps {
  label: string;
  value: string;
  accent?: string;
}

const StatCard = ({ label, value, accent }: StatCardProps) => (
  <Card className="p-4">
    <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
    <p className="mt-2 text-2xl font-semibold text-ink">{value}</p>
    {accent && <p className="mt-1 text-xs text-success">{accent}</p>}
  </Card>
);

export default StatCard;
