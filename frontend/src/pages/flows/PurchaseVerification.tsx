import { useState } from "react";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import { submitPurchaseRequest } from "../../api/transactions";
import { useMutation } from "../../hooks/useApi";

const PurchaseVerification = () => {
  const { mutate, isLoading } = useMutation(submitPurchaseRequest);
  const [form, setForm] = useState({
    listing_id: "",
    payment_method: "card",
    offer_price_FCFA: "",
    message_to_agent: "",
    identity_card: null as File | null
  });
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!form.listing_id || !form.identity_card) {
      setMessage("Listing ID and identity card are required.");
      return;
    }
    setMessage(null);
    try {
      await mutate({
        listing_id: form.listing_id,
        payment_method: form.payment_method,
        identity_card: form.identity_card,
        offer_price_FCFA: form.offer_price_FCFA ? Number(form.offer_price_FCFA) : undefined,
        message_to_agent: form.message_to_agent || undefined
      });
      setMessage("Purchase request submitted.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to submit purchase request.");
    }
  };

  return (
    <AppShell>
      <section className="space-y-8">
        <h2 className="text-2xl font-semibold">Purchase Verification & Signing</h2>
        <Card className="p-6 space-y-4">
          <h3 className="text-lg font-semibold">Required Documents</h3>
          <Input
            label="Listing ID"
            placeholder="Listing ID"
            value={form.listing_id}
            onChange={(event) => setForm((prev) => ({ ...prev, listing_id: event.target.value }))}
          />
          <Input
            label="Offer Price (FCFA)"
            placeholder="Offer price"
            value={form.offer_price_FCFA}
            onChange={(event) => setForm((prev) => ({ ...prev, offer_price_FCFA: event.target.value }))}
          />
          <Select
            label="Payment Method"
            value={form.payment_method}
            onChange={(event) => setForm((prev) => ({ ...prev, payment_method: event.target.value }))}
          >
            <option value="card">Credit Card</option>
            <option value="cash">Cash on Arrival</option>
            <option value="wire">Wire Transfer</option>
          </Select>
          <Input
            label="Message to Agent"
            placeholder="Optional message"
            value={form.message_to_agent}
            onChange={(event) => setForm((prev) => ({ ...prev, message_to_agent: event.target.value }))}
          />
          <div>
            <label className="text-sm text-muted">Identity Card</label>
            <input
              type="file"
              className="mt-2 block w-full text-sm"
              onChange={(event) =>
                setForm((prev) => ({ ...prev, identity_card: event.target.files?.[0] ?? null }))
              }
            />
          </div>
          <Button variant="secondary" size="sm" onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? "Uploading..." : "Submit Documents"}
          </Button>
          {message && <p className="text-xs text-muted">{message}</p>}
        </Card>
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Digital Signature</h3>
          <Input label="Signature" placeholder="Type your full name" />
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="outline">Save Draft</Button>
            <Button variant="accent" onClick={handleSubmit} disabled={isLoading}>Continue to Review</Button>
          </div>
        </Card>
      </section>
    </AppShell>
  );
};

export default PurchaseVerification;
