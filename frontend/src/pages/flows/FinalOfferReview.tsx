import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

const FinalOfferReview = () => (
  <AppShell>
    <section className="space-y-8">
      <h2 className="text-2xl font-semibold">Final Offer Review</h2>
      <Card className="p-6 space-y-4">
        <h3 className="text-sm font-semibold">Buyer Information</h3>
        {[
          ["Buyer Name", "Sophia Carter"],
          ["Contact Number", "(555) 123-4567"],
          ["Email Address", "sophia.carter@email.com"],
          ["Mailing Address", "123 Elm Street, Anytown, CA 91234"]
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between text-sm text-muted">
            <span>{label}</span>
            <span className="text-ink">{value}</span>
          </div>
        ))}
      </Card>
      <Card className="p-6 space-y-4">
        <h3 className="text-sm font-semibold">Financial Breakdown</h3>
        {[
          ["Offer Price", "$1,200,000"],
          ["Deposit Amount", "$120,000"],
          ["Estimated Closing Costs", "$15,000"],
          ["Total Estimated Costs", "$1,335,000"]
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between text-sm text-muted">
            <span>{label}</span>
            <span className="text-ink">{value}</span>
          </div>
        ))}
      </Card>
      <div className="flex items-center gap-3">
        <input type="checkbox" />
        <p className="text-xs text-muted">I have read and agree to the Legal Disclosure and Terms of Service.</p>
      </div>
      <Button className="w-56">Submit Formal Offer</Button>
    </section>
  </AppShell>
);

export default FinalOfferReview;
