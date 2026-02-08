import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

const PurchaseVerification = () => (
  <AppShell>
    <section className="space-y-8">
      <h2 className="text-2xl font-semibold">Purchase Verification & Signing</h2>
      <Card className="p-6">
        <h3 className="text-lg font-semibold">Required Documents</h3>
        <div className="mt-4 space-y-4">
          {["Proof of Funds", "Identification", "Signed Offer Letter"].map((doc) => (
            <div key={doc} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">{doc}</p>
                <p className="text-xs text-muted">Upload to verify financial capacity.</p>
              </div>
              <Button variant="secondary" size="sm">Upload</Button>
            </div>
          ))}
        </div>
      </Card>
      <Card className="p-6">
        <h3 className="text-lg font-semibold">Digital Signature</h3>
        <Input label="Signature" placeholder="Type your full name" />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline">Save Draft</Button>
          <Button variant="accent">Continue to Review</Button>
        </div>
      </Card>
    </section>
  </AppShell>
);

export default PurchaseVerification;
