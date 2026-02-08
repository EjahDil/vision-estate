import Card from "../ui/Card";

interface FeatureCardProps {
  title: string;
  description: string;
}

const FeatureCard = ({ title, description }: FeatureCardProps) => (
  <Card className="p-5">
    <h4 className="text-sm font-semibold text-ink">{title}</h4>
    <p className="mt-2 text-sm text-muted">{description}</p>
  </Card>
);

export default FeatureCard;
