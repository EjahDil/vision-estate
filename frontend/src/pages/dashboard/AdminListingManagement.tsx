import { useState } from "react";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import LinkButton from "../../components/ui/LinkButton";
import { adminSidebar } from "../../data/dashboardNav";
import { adminNav } from "../../data/topNav";
import { deleteListing, listMyListings } from "../../api/listings";
import { useApi, useMutation } from "../../hooks/useApi";
import { getListingPrice } from "../../utils/listing";

const AdminListingManagement = () => {
  const [search, setSearch] = useState("");
  const { data, isLoading, error, reload } = useApi(
    () => listMyListings({ location: search || undefined }),
    [search]
  );
  const { mutate: removeListing, isLoading: deleting } = useMutation(deleteListing);

  const listings = data ?? [];

  const handleDelete = async (id: string) => {
    await removeListing(id);
    reload();
  };

  return (
    <DashboardShell sidebarItems={adminSidebar} navItems={adminNav} actionLabel="actions.newListing" actionHref="/admin/new-listing-media">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Listings</h2>
          <LinkButton to="/admin/new-listing-media" label="Create New Listing" variant="secondary" size="sm" />
        </div>
        <Card className="p-4">
          <input
            className="w-full rounded-md border border-border bg-surface px-4 py-2 text-sm"
            placeholder="Search listings by location"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </Card>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading listings...</p>}
        <Card className="overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface">
              <tr className="text-muted">
                <th className="px-4 py-3">Property</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Approval</th>
                <th className="px-4 py-3">VR Gallery</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing) => {
                const price = getListingPrice(listing);
                return (
                  <tr key={listing.id} className="border-t border-border/70">
                    <td className="px-4 py-4">{listing.title ?? "Untitled"}</td>
                    <td className="px-4 py-4 text-primary">{listing.status ?? "active"}</td>
                    <td className="px-4 py-4">{price.label}</td>
                    <td className="px-4 py-4 text-muted">
                      {listing.approval_status ?? "approved"}
                    </td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-surface px-3 py-1 text-xs">Scene Pending</span>
                    </td>
                    <td className="px-4 py-4 text-primary space-x-3">
                      <LinkButton to={`/catalogue/${listing.id}`} label="View" variant="ghost" size="sm" />
                      <LinkButton to={`/listing-analytics?listingId=${listing.id}`} label="Stats" variant="ghost" size="sm" />
                      <Button variant="outline" size="sm" disabled={deleting} onClick={() => handleDelete(listing.id)}>
                        Delete
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      </div>
    </DashboardShell>
  );
};

export default AdminListingManagement;
