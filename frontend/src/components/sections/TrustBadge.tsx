import { ShieldCheck } from "lucide-react";

interface TrustBadgeProps {
  title?: string;
  description?: string;
  compact?: boolean;
}

const TrustBadge = ({ title, description, compact = false }: TrustBadgeProps) => {
  if (compact) {
    return (
      <div className="flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-xs text-white backdrop-blur">
        <ShieldCheck className="h-4 w-4 text-emerald-400" />
        Verified
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
      <ShieldCheck className="h-6 w-6 text-emerald-500" />
      <div>
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm text-muted">{description}</p>
      </div>
    </div>
  );
};

export default TrustBadge;
