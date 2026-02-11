import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { createOffer } from "../../api/offers";
import { useMutation } from "../../hooks/useApi";

const FinalOfferReview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const offerState = (location.state as { offer?: Record<string, string> } | null)?.offer;
  const { mutate, isLoading } = useMutation(createOffer);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const offerPayload = useMemo(() => {
    if (!offerState) {
      return null;
    }
    return {
      listing_id: offerState.listing_id,
      offer_price: offerState.offer_price ? Number(offerState.offer_price) : undefined,
      currency: offerState.currency,
      closing_date: offerState.closing_date || undefined,
      contingencies: offerState.contingencies || undefined,
      deposit_amount: offerState.deposit_amount ? Number(offerState.deposit_amount) : undefined,
      deposit_method: offerState.deposit_method || undefined
    };
  }, [offerState]);

  const handleSubmit = async () => {
    if (!offerPayload) {
      setError("Missing offer details. Go back to the offer form.");
      return;
    }
    if (!agreed) {
      setError("Please agree to the terms before submitting.");
      return;
    }
    setError(null);
    try {
      const offer = await mutate(offerPayload);
      navigate("/offer-submitted", { state: { offer } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit offer.");
    }
  };

  return (
    <AppShell>
      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Final Offer Review</h2>
        <Card className="p-6 space-y-4">
          <h3 className="text-sm font-semibold">Offer Summary</h3>
          {offerPayload ? (
            [
              ["Listing ID", offerPayload.listing_id],
              ["Offer Price", offerPayload.offer_price ? `${offerPayload.offer_price} ${offerPayload.currency}` : "—"],
              ["Deposit Amount", offerPayload.deposit_amount ?? "—"],
              ["Closing Date", offerPayload.closing_date ?? "—"],
              ["Contingencies", offerPayload.contingencies ?? "—"]
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-sm text-muted">
                <span>{label}</span>
                <span className="text-ink">{String(value)}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted">No offer details found.</p>
          )}
        </Card>
        <div className="flex items-center gap-3">
          <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
          <p className="text-xs text-muted">I have read and agree to the Legal Disclosure and Terms of Service.</p>
        </div>
        {error && <p className="text-xs text-rose-500">{error}</p>}
        <Button className="w-56" onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? "Submitting..." : "Submit Formal Offer"}
        </Button>
      </section>
    </AppShell>
  );
};

export default FinalOfferReview;
