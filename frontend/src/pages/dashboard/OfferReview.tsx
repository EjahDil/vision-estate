import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";
import { getOffer, listOffers, updateOffer } from "../../api/offers";
import { useApi, useMutation } from "../../hooks/useApi";

const OfferReview = () => {
  const { offerId } = useParams();
  const navigate = useNavigate();
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(offerId ?? null);
  const { data: offers } = useApi(() => listOffers(false), []);

  useEffect(() => {
    if (offerId) {
      setSelectedOfferId(offerId);
    }
  }, [offerId]);

  useEffect(() => {
    if (!selectedOfferId && offers && offers.length > 0) {
      setSelectedOfferId(offers[0].id);
    }
  }, [offers, selectedOfferId]);

  const { data: offer, isLoading, error } = useApi(
    () => (selectedOfferId ? getOffer(selectedOfferId) : Promise.resolve(null)),
    [selectedOfferId]
  );
  const { mutate: setStatus } = useMutation((payload: { id: string; status: string }) =>
    updateOffer(payload.id, { status: payload.status })
  );
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const handleStatus = async (status: string) => {
    if (!selectedOfferId) {
      return;
    }
    setActionMessage(null);
    try {
      await setStatus({ id: selectedOfferId, status });
      setActionMessage(`Offer marked as ${status}.`);
    } catch (err) {
      setActionMessage(err instanceof Error ? err.message : "Unable to update offer.");
    }
  };

  return (
    <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Offer Review</h2>
          <div className="flex gap-3">
            <Button onClick={() => handleStatus("accepted")}>Accept Offer</Button>
            <Button variant="secondary" onClick={() => handleStatus("rejected")}>Reject</Button>
            <Button
              variant="outline"
              onClick={() => selectedOfferId && navigate(`/counter-offer-negotiation?offerId=${selectedOfferId}`)}
            >
              Send Counter-Offer
            </Button>
          </div>
        </div>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading offer...</p>}
        {offer && (
          <>
            <Card className="p-6">
              <h3 className="text-sm font-semibold">Offer Financials</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm text-muted">
                <div>
                  <p>Offer Price</p>
                  <p className="text-ink font-semibold">{offer.offer_price ?? "—"} {offer.currency ?? ""}</p>
                </div>
                <div>
                  <p>Deposit</p>
                  <p className="text-ink font-semibold">{offer.deposit_amount ?? "—"}</p>
                </div>
                <div>
                  <p>Status</p>
                  <p className="text-ink font-semibold">{offer.status ?? "pending"}</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <h3 className="text-sm font-semibold">Buyer Profile</h3>
              <div className="mt-4 grid gap-4 text-sm text-muted">
                <div className="flex justify-between">
                  <span>Buyer Name</span>
                  <span className="text-ink">{offer.buyer_username ?? "Buyer"}</span>
                </div>
                <div className="flex justify-between">
                  <span>Listing</span>
                  <span className="text-ink">{offer.listing_id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Verification Status</span>
                  <span className="text-ink">Pending</span>
                </div>
              </div>
            </Card>
          </>
        )}
        {actionMessage && <p className="text-xs text-muted">{actionMessage}</p>}
      </div>
    </DashboardShell>
  );
};

export default OfferReview;
