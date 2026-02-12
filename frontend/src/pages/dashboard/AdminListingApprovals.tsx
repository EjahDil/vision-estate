import { useMemo, useState } from "react";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { adminSidebar } from "../../data/dashboardNav";
import { adminNav } from "../../data/topNav";
import { listPendingListings, reviewListing } from "../../api/listings";
import { useApi, useMutation } from "../../hooks/useApi";
import { getListingPrice } from "../../utils/listing";

interface ReviewPayload {
  listingId: string;
  decision: "approved" | "rejected";
}

const AdminListingApprovals = () => {
  // Fetch pending listings
  const { data, isLoading, error, reload } = useApi(() => listPendingListings(), []);

  // Mutation for approving/rejecting listings
  const { mutate: mutateReview, isLoading: isReviewing } = useMutation(
    ({ listingId, decision }: ReviewPayload) => reviewListing(listingId, { decision })
  );

  const [message, setMessage] = useState<string | null>(null);

  // Memoize pending listings
  const pendingListings = useMemo(() => data ?? [], [data]);

  // Handle approve/reject actions
  const handleReview = async (payload: ReviewPayload) => {
    setMessage(null);
    try {
      await mutateReview(payload);
      setMessage(
        payload.decision === "approved"
          ? "Listing approved successfully."
          : "Listing rejected successfully."
      );
      reload(); // Refresh the pending listings
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to update listing approval.");
    }
  };

  return (
    <DashboardShell sidebarItems={adminSidebar} navItems={adminNav}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Listing Approval Queue</h2>
          <p className="text-sm text-muted">Pending: {pendingListings.length}</p>
        </div>

        {/* Display messages */}
        {message && <p className="text-xs text-muted">{message}</p>}
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading pending listings...</p>}

        <Card className="overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface">
              <tr className="text-muted">
                <th className="px-4 py-3">Property</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingListings.length > 0 ? (
                pendingListings.map((listing) => {
                  const price = getListingPrice(listing);
                  return (
                    <tr key={listing.id} className="border-t border-border/70">
                      <td className="px-4 py-4">
                        <p className="font-semibold">{listing.title ?? "Untitled"}</p>
                        <p className="text-xs text-muted">{listing.location ?? "No location"}</p>
                      </td>
                      <td className="px-4 py-4">{listing.owner_username ?? "Unknown"}</td>
                      <td className="px-4 py-4">{price.label}</td>
                      <td className="px-4 py-4">{listing.created_at?.slice(0, 10) ?? "-"}</td>
                      <td className="px-4 py-4">
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            disabled={isReviewing}
                            onClick={() =>
                              handleReview({ listingId: listing.id, decision: "approved" })
                            }
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isReviewing}
                            onClick={() =>
                              handleReview({ listingId: listing.id, decision: "rejected" })
                            }
                          >
                            Reject
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                !isLoading && (
                  <tr>
                    <td className="px-4 py-8 text-sm text-muted" colSpan={5}>
                      No listings are waiting for admin approval.
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </Card>
      </div>
    </DashboardShell>
  );
};

export default AdminListingApprovals;
