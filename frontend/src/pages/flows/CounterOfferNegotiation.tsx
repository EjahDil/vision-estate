import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";

const CounterOfferNegotiation = () => (
  <AppShell>
    <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <Card className="p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Counter-Offer Negotiation</h2>
        <p className="text-sm text-muted">Original Offer · Purchase Price $1,250,000</p>
        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Purchase Price" placeholder="$" />
          <Input label="Closing Date" placeholder="YYYY-MM-DD" />
          <Input label="Contingency Period" placeholder="30 days" />
          <Textarea label="Seller's Notes" placeholder="Add a personal message" />
        </div>
      </Card>
      <div className="space-y-4">
        <Button className="w-full">Send Counter-Offer</Button>
        <Button className="w-full" variant="secondary">Save Draft</Button>
      </div>
    </section>
  </AppShell>
);

export default CounterOfferNegotiation;
