import Card from "../ui/Card";
import Button from "../ui/Button";

interface ListingCardProps {
  title: string;
  location: string;
  price: string;
  image: string;
}

const ListingCard = ({ title, location, price, image }: ListingCardProps) => (
  <Card className="overflow-hidden">
    <div className="h-40 w-full bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
    <div className="p-4">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <p className="text-xs text-muted">{location}</p>
      <p className="mt-2 text-sm font-semibold text-primary">{price}</p>
      <div className="mt-4">
        <Button variant="secondary" size="sm">View Details</Button>
      </div>
    </div>
  </Card>
);

export default ListingCard;
