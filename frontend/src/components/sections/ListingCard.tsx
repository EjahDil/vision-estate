// import Card from "../ui/Card";
// import Button from "../ui/Button";
// import { formatCurrency } from "../../utils/format";
// import { loadSession } from "../../api";
// import { useNavigate } from "react-router-dom";

// export interface ListingCardProps {
//   id?: string;
//   title: string;
//   location?: string | null;
//   price?: string | number | null;
//   currency?: string | null;
//   image?: string | null;
//   href?: string;
// }

// const resolvePrice = (price: ListingCardProps["price"], currency?: string | null) => {
//   if (price === null || price === undefined || price === "") {
//     return "Price on request";
//   }
//   if (typeof price === "number") {
//     return formatCurrency(price, currency ?? "USD");
//   }
//   return price;
// };

// const ListingCard = ({ id, title, location, price, currency, image, href }: ListingCardProps) => {
//   const navigate = useNavigate();
//   const resolvedHref = href ?? (id ? `/catalogue/${id}` : undefined);
//   const displayPrice = resolvePrice(price, currency);

//   const handleViewDetails = () => {
//     const session = loadSession();
//     if (!session) {
//       navigate("/login"); 
//       return;
//     }
//     if (resolvedHref) {
//       navigate(resolvedHref);
//     }
//   };

//   return (
//     <Card className="overflow-hidden">
//       <div
//         className="h-40 w-full bg-cover bg-center"
//         style={{ backgroundImage: `url(${image ?? ""})` }}
//       />
//       <div className="p-4">
//         <p className="text-sm font-semibold text-ink">{title}</p>
//         <p className="text-xs text-muted">{location ?? "Location TBD"}</p>
//         <p className="mt-2 text-sm font-semibold text-primary">{displayPrice}</p>
//         <div className="mt-4">
//           <Button variant="secondary" size="sm" onClick={handleViewDetails}>
//             View Details
//           </Button>
//         </div>
//       </div>
//     </Card>
//   );
// };

// export default ListingCard;


import Card from "../ui/Card";
import Button from "../ui/Button";
import { formatCurrency } from "../../utils/format";
import { loadSession } from "../../api";
import { useNavigate } from "react-router-dom";
import TrustBadge from "./TrustBadge";

export interface ListingCardProps {
  id?: string;
  title: string;
  location?: string | null;
  price?: string | number | null;
  currency?: string | null;
  image?: string | null;
  href?: string;
  verified?: boolean;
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

const ListingCard = ({
  id,
  title,
  location,
  price,
  currency,
  image,
  href,
  verified = true,
}: ListingCardProps) => {
  const navigate = useNavigate();
  const resolvedHref = href ?? (id ? `/catalogue/${id}` : undefined);
  const displayPrice = resolvePrice(price, currency);

  const handleViewDetails = () => {
    const session = loadSession();
    if (!session) {
      navigate("/login");
      return;
    }
    if (resolvedHref) {
      navigate(resolvedHref);
    }
  };

  return (
    <Card className="overflow-hidden">
      {/* Image container relative */}
      <div
        className="relative h-40 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(/images/demo3.jpeg)` }}
      >
        {verified && (
          <div className="absolute bottom-2 right-2">
            <TrustBadge compact />
          </div>
        )}
      </div>

      {/* Card content */}
      <div className="p-4">
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="text-xs text-muted">{location ?? "Location TBD"}</p>
        <p className="mt-2 text-sm font-semibold text-primary">{displayPrice}</p>
        <div className="mt-4">
          <Button variant="secondary" size="sm" onClick={handleViewDetails}>
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ListingCard;