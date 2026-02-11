import { useLocation, useNavigate } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { getOffer, getCounterOffer } from "../../api/offers";
import { useApi } from "../../hooks/useApi";

const CounterOfferReceived = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const offerId = params.get("offerId");

  const { data: offer } = useApi(() => (offerId ? getOffer(offerId) : Promise.resolve(null)), [offerId]);
  const { data: counter, isLoading, error } = useApi(
    () => (offerId ? getCounterOffer(offerId) : Promise.resolve(null)),
    [offerId]
  );

  return (
    <AppShell>
      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Counter-Offer Received</h2>
        <p className="text-sm text-muted">
          {offerId ? `You've received a counter-offer for offer ${offerId}.` : "Select an offer to view details."}
        </p>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading counter-offer...</p>}
        {counter && (
          <>
            <Card className="p-6">
              <h3 className="text-sm font-semibold">Offer Comparison</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm">
                <div>
                  <p className="text-muted">Purchase Price</p>
                  <p className="font-semibold">{offer?.offer_price ?? "—"} {offer?.currency ?? ""}</p>
                </div>
                <div>
                  <p className="text-muted">Your Offer</p>
                  <p className="font-semibold text-primary">{offer?.offer_price ?? "—"} {offer?.currency ?? ""}</p>
                </div>
                <div>
                  <p className="text-muted">Seller's Counter</p>
                  <p className="font-semibold">{counter.purchase_price ?? "—"}</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <h3 className="text-sm font-semibold">Message from Seller</h3>
              <p className="mt-3 text-sm text-muted">
                {counter.seller_notes ?? "Please review the updated terms and let us know your decision."}
              </p>
            </Card>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => navigate(`/offer-review/${offerId ?? ""}`)}>Accept Counter-Offer</Button>
              <Button variant="secondary" onClick={() => navigate(`/offer-details?listingId=${offer?.listing_id ?? ""}`)}>
                Reply with New Offer
              </Button>
              <Button variant="outline">Decline</Button>
            </div>
          </>
        )}
      </section>
    </AppShell>
  );
};

export default CounterOfferReceived;
