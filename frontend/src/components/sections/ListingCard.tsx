import Card from "../ui/Card";
import Button from "../ui/Button";
import LinkButton from "../ui/LinkButton";
import { formatCurrency } from "../../utils/format";

export interface ListingCardProps {
  id?: string;
  title: string;
  location?: string | null;
  price?: string | number | null;
  currency?: string | null;
  image?: string | null;
  href?: string;
}

const resolvePrice = (price: ListingCardProps["price"], currency?: string | null) => {
  if (price === null || price === undefined || price === "") {
    return "Price on request";
  }
  if (typeof price === "number") {
    return formatCurrency(price, currency ?? "USD");
  }
  return price;
};

const ListingCard = ({ id, title, location, price, currency, image, href }: ListingCardProps) => {
  const resolvedHref = href ?? (id ? `/catalogue/${id}` : undefined);
  const displayPrice = resolvePrice(price, currency);

  return (
  <Card className="overflow-hidden">
    <div
      className="h-40 w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${image ?? ""})` }}
    />
    <div className="p-4">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <p className="text-xs text-muted">{location ?? "Location TBD"}</p>
      <p className="mt-2 text-sm font-semibold text-primary">{displayPrice}</p>
      <div className="mt-4">
        {resolvedHref ? (
          <LinkButton to={resolvedHref} label="View Details" variant="secondary" size="sm" />
        ) : (
          <Button variant="secondary" size="sm">View Details</Button>
        )}
      </div>
    </div>
  </Card>
  );
};

export default ListingCard;
