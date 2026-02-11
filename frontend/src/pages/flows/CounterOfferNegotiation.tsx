import { useState } from "react";
import { useLocation } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";
import { createCounterOffer } from "../../api/offers";
import type { CounterOfferCreate } from "../../api/types";
import { useMutation } from "../../hooks/useApi";

const CounterOfferNegotiation = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const offerId = params.get("offerId");
  const { mutate, isLoading } = useMutation((payload: CounterOfferCreate) =>
    createCounterOffer(offerId ?? "", payload)
  );
  const [form, setForm] = useState({
    purchase_price: "",
    closing_date: "",
    contingency_period: "",
    seller_notes: ""
  });
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!offerId) {
      setMessage("Offer ID is required.");
      return;
    }
    setMessage(null);
    try {
      await mutate({
        offer_id: offerId,
        purchase_price: form.purchase_price ? Number(form.purchase_price) : undefined,
        closing_date: form.closing_date || undefined,
        contingency_period: form.contingency_period || undefined,
        seller_notes: form.seller_notes || undefined
      });
      setMessage("Counter-offer sent.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to send counter-offer.");
    }
  };

  return (
    <AppShell>
      <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <Card className="p-6 space-y-4">
          <h2 className="text-2xl font-semibold">Counter-Offer Negotiation</h2>
          <p className="text-sm text-muted">Offer ID · {offerId ?? "—"}</p>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Purchase Price"
              placeholder="$"
              value={form.purchase_price}
              onChange={(event) => setForm((prev) => ({ ...prev, purchase_price: event.target.value }))}
            />
            <Input
              label="Closing Date"
              placeholder="YYYY-MM-DD"
              value={form.closing_date}
              onChange={(event) => setForm((prev) => ({ ...prev, closing_date: event.target.value }))}
            />
            <Input
              label="Contingency Period"
              placeholder="30 days"
              value={form.contingency_period}
              onChange={(event) => setForm((prev) => ({ ...prev, contingency_period: event.target.value }))}
            />
            <Textarea
              label="Seller's Notes"
              placeholder="Add a personal message"
              value={form.seller_notes}
              onChange={(event) => setForm((prev) => ({ ...prev, seller_notes: event.target.value }))}
            />
          </div>
        </Card>
        <div className="space-y-4">
          <Button className="w-full" onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? "Sending..." : "Send Counter-Offer"}
          </Button>
          <Button className="w-full" variant="secondary">Save Draft</Button>
          {message && <p className="text-xs text-muted">{message}</p>}
        </div>
      </section>
    </AppShell>
  );
};

export default CounterOfferNegotiation;
