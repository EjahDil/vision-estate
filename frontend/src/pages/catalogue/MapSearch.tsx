import { useMemo } from "react";
import AppShell from "../../components/layout/AppShell";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import LinkButton from "../../components/ui/LinkButton";
import { listListings } from "../../api/listings";
import { useApi } from "../../hooks/useApi";
import { getListingImage, getListingPrice } from "../../utils/listing";

const MapSearch = () => {
  const { data, isLoading, error } = useApi(() => listListings({ limit: 1 }), []);
  const listing = useMemo(() => (data && data.length > 0 ? data[0] : null), [data]);
  const price = listing ? getListingPrice(listing) : null;

  return (
    <AppShell>
      <section className="space-y-6">
        <Card className="p-6">
          <div className="flex flex-col gap-4">
            <Input placeholder="Search for properties" />
            <div className="h-72 rounded-xl bg-gradient-to-br from-emerald-100 via-emerald-200 to-emerald-300" />
          </div>
        </Card>
        <div className="flex items-center justify-between">
          <Button variant="secondary">Return to Grid</Button>
          <span className="text-xs text-muted">Use arrow keys to navigate</span>
        </div>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading map highlights...</p>}
        {listing && (
          <Card className="overflow-hidden">
            <div
              className="h-48 bg-cover bg-center"
              style={{ backgroundImage: `url(${getListingImage(listing)})` }}
            />
            <div className="p-4">
              <p className="text-sm font-semibold">{listing.title ?? "Luxury Listing"}</p>
              <p className="text-xs text-muted">{listing.location ?? "Location TBD"} · {price?.label}</p>
              <LinkButton className="mt-4 inline-flex" to={`/catalogue/${listing.id}`} label="View Details" size="sm" />
            </div>
          </Card>
        )}
      </section>
    </AppShell>
  );
};

export default MapSearch;
