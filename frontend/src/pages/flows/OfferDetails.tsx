import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import Progress from "../../components/ui/Progress";

const OfferDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const listingIdParam = params.get("listingId") ?? "";
  const [form, setForm] = useState({
    listing_id: listingIdParam,
    offer_price: "",
    currency: "USD",
    closing_date: "",
    contingencies: "",
    deposit_amount: "",
    deposit_method: "Wire Transfer"
  });

  const handleNext = () => {
    navigate("/final-offer-review", { state: { offer: form } });
  };

  return (
    <AppShell>
      <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Offer Details</h2>
          <Progress value={25} />
          <Card className="p-6 space-y-4">
            <Input
              label="Listing ID"
              placeholder="Listing ID"
              value={form.listing_id}
              onChange={(event) => setForm((prev) => ({ ...prev, listing_id: event.target.value }))}
            />
            <Input
              label="Offer Price"
              placeholder="$"
              value={form.offer_price}
              onChange={(event) => setForm((prev) => ({ ...prev, offer_price: event.target.value }))}
            />
            <Select
              label="Currency"
              value={form.currency}
              onChange={(event) => setForm((prev) => ({ ...prev, currency: event.target.value }))}
            >
              <option>USD</option>
              <option>EUR</option>
              <option>XOF</option>
            </Select>
            <Input
              label="Proposed Closing Date"
              placeholder="YYYY-MM-DD"
              value={form.closing_date}
              onChange={(event) => setForm((prev) => ({ ...prev, closing_date: event.target.value }))}
            />
            <Textarea
              label="Contingencies"
              placeholder="Inspection, Appraisal, Financing"
              value={form.contingencies}
              onChange={(event) => setForm((prev) => ({ ...prev, contingencies: event.target.value }))}
            />
          </Card>
          <Card className="p-6 space-y-4">
            <Input
              label="Earnest Money Deposit"
              placeholder="$"
              value={form.deposit_amount}
              onChange={(event) => setForm((prev) => ({ ...prev, deposit_amount: event.target.value }))}
            />
            <Select
              label="Deposit Method"
              value={form.deposit_method}
              onChange={(event) => setForm((prev) => ({ ...prev, deposit_method: event.target.value }))}
            >
              <option>Wire Transfer</option>
              <option>Cashier's Check</option>
              <option>Escrow</option>
            </Select>
          </Card>
          <Button className="w-32" onClick={handleNext}>Next</Button>
        </div>
        <Card className="overflow-hidden">
          <div
            className="h-64 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80)"
            }}
          />
        </Card>
      </section>
    </AppShell>
  );
};

export default OfferDetails;
