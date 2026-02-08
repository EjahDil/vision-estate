import Card from "../ui/Card";

interface RecommendationPanelProps {
  title?: string;
  items: string[];
}

const RecommendationPanel = ({ title = "AI Recommendations", items }: RecommendationPanelProps) => (
  <Card className="p-5">
    <p className="text-sm font-semibold text-ink">{title}</p>
    <ul className="mt-3 space-y-2 text-sm text-muted">
      {items.map((item) => (
        <li key={item}>• {item}</li>
      ))}
    </ul>
    <p className="mt-4 text-xs text-muted">Powered by the Vision Estates recommender engine.</p>
  </Card>
);

export default RecommendationPanel;
