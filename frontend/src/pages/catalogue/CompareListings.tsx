import AppShell from "../../components/layout/AppShell";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/sections/SectionHeader";
import { listListings } from "../../api/listings";
import { useApi } from "../../hooks/useApi";
import { getListingImage, getListingPrice } from "../../utils/listing";
import { Link, useLocation, useNavigate } from "react-router-dom";


const CompareListings = () => {
  const { data, isLoading, error } = useApi(() => listListings({ limit: 3 }), []);
  const listings = data ?? [];
  const navigate = useNavigate();

  return (
    <AppShell>
      <SectionHeader title="Compare Listings" subtitle="Side-by-side feature analysis" />
      {error && <p className="text-xs text-rose-500">{error}</p>}
      {isLoading && <p className="text-sm text-muted">Loading comparison data...</p>}
      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface">
            <tr className="text-muted">
              <th className="px-4 py-3">Property</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Rooms</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Key Features</th>
            </tr>
          </thead>
          <tbody>
            {listings.map((listing) => {
              const price = getListingPrice(listing);
              return (
                <tr key={listing.id} className="border-t border-border/70">
                  <td className="px-4 py-4 font-semibold">
                    <div className="flex items-center gap-3">
                      <img src={getListingImage(listing)} alt={listing.title ?? "Listing"} className="h-10 w-10 rounded-full object-cover" />
                      <span>{listing.title ?? "Untitled"}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">{price.label}</td>
                  <td className="px-4 py-4 text-primary">{listing.location ?? "—"}</td>
                  <td className="px-4 py-4">{listing.rooms ?? "—"}</td>
                  <td className="px-4 py-4">{listing.status ?? "—"}</td>
                  <td className="px-4 py-4">{listing.property_type ?? "Luxury"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
      <div className="flex flex-wrap gap-4">
        <Button onClick={() => navigate("/messages")}>
      Inquire Now
    </Button>
      </div>
    </AppShell>
  );
};

export default CompareListings;
