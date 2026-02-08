import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import Progress from "../../components/ui/Progress";

const OfferDetails = () => (
  <AppShell>
    <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Offer Details</h2>
        <Progress value={25} />
        <Card className="p-6 space-y-4">
          <Input label="Offer Price" placeholder="$" />
          <Select label="Currency">
            <option>USD</option>
            <option>EUR</option>
            <option>XOF</option>
          </Select>
          <Input label="Proposed Closing Date" placeholder="MM/DD/YYYY" />
          <Textarea label="Contingencies" placeholder="Inspection, Appraisal, Financing" />
        </Card>
        <Card className="p-6 space-y-4">
          <Input label="Earnest Money Deposit" placeholder="$" />
          <Select label="Deposit Method">
            <option>Wire Transfer</option>
            <option>Cashier's Check</option>
            <option>Escrow</option>
          </Select>
        </Card>
        <Button className="w-32">Next</Button>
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

export default OfferDetails;
