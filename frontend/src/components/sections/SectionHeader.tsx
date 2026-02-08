interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => (
  <div>
    <h2 className="text-2xl font-semibold text-ink">{title}</h2>
    {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
  </div>
);

export default SectionHeader;
