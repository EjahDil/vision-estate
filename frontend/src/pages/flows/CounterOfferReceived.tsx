import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

const CounterOfferReceived = () => (
  <AppShell>
    <section className="space-y-8">
      <h2 className="text-2xl font-semibold">Counter-Offer Received</h2>
      <p className="text-sm text-muted">
        You've received a counter-offer for the property at 123 Oak Street.
      </p>
      <Card className="p-6">
        <h3 className="text-sm font-semibold">Offer Comparison</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm">
          <div>
            <p className="text-muted">Purchase Price</p>
            <p className="font-semibold">$1,200,000</p>
          </div>
          <div>
            <p className="text-muted">Your Offer</p>
            <p className="font-semibold text-primary">$1,200,000</p>
          </div>
          <div>
            <p className="text-muted">Seller's Counter</p>
            <p className="font-semibold">$1,250,000</p>
          </div>
        </div>
      </Card>
      <Card className="p-6">
        <h3 className="text-sm font-semibold">Message from Seller</h3>
        <p className="mt-3 text-sm text-muted">
          Thank you for your offer. We appreciate your interest and propose a slight adjustment to the closing date and
          purchase price. Please review and let us know your decision.
        </p>
      </Card>
      <div className="flex flex-wrap gap-3">
        <Button>Accept Counter-Offer</Button>
        <Button variant="secondary">Reply with New Offer</Button>
        <Button variant="outline">Decline</Button>
      </div>
    </section>
  </AppShell>
);

export default CounterOfferReceived;
