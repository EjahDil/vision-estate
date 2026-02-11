import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import StatCard from "../../components/ui/StatCard";
import { buyerSidebar } from "../../data/dashboardNav";
import { buyerNav } from "../../data/topNav";
import { listSavedListings } from "../../api/listings";
import { useApi } from "../../hooks/useApi";
import { getListingImage, getListingPrice } from "../../utils/listing";
import LinkButton from "../../components/ui/LinkButton";

const SavedProperties = () => {
  const { data, isLoading, error } = useApi(() => listSavedListings(), []);
  const listings = data ?? [];

  return (
    <DashboardShell sidebarItems={buyerSidebar} navItems={buyerNav} actionLabel="nav.signIn" actionHref="/login">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Saved Properties</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <StatCard label="Total Saved" value={`${listings.length}`} />
          <StatCard label="Recently Updated" value={listings.length ? "1" : "0"} />
        </div>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading saved properties...</p>}
        {listings.map((listing) => {
          const price = getListingPrice(listing);
          return (
            <Card key={listing.id} className="p-6 grid gap-6 md:grid-cols-[2fr_1fr]">
              <div>
                <p className="text-sm text-primary">{price.label}</p>
                <h3 className="text-lg font-semibold">{listing.title ?? "Saved listing"}</h3>
                <p className="text-sm text-muted">{listing.location ?? "Location TBD"}</p>
                <div className="mt-4 flex gap-3">
                  <LinkButton to={`/catalogue/${listing.id}`} label="View Details" variant="secondary" size="sm" />
                  <Button variant="outline" size="sm">Message Agent</Button>
                </div>
              </div>
              <div
                className="h-32 rounded-xl bg-cover bg-center"
                style={{ backgroundImage: `url(${getListingImage(listing)})` }}
              />
            </Card>
          );
        })}
      </div>
    </DashboardShell>
  );
};

export default SavedProperties;
