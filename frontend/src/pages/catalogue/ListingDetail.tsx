import AppShell from "../../components/layout/AppShell";
import SectionHeader from "../../components/sections/SectionHeader";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

const ListingDetail = () => (
  <AppShell>
    <div className="space-y-10">
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div
          className="h-[360px] w-full bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80)"
          }}
        />
      </section>

      <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <SectionHeader title="About this property" />
          <p className="text-sm text-muted">
            This stunning estate offers unparalleled luxury and privacy. Situated on a sprawling lot, the property
            features a home theater, gourmet kitchen, and resort-style pool.
          </p>
          <Card className="p-6">
            <h3 className="text-lg font-semibold">Key Features</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                ["Bedrooms", "5"],
                ["Bathrooms", "6"],
                ["Square Footage", "8,500 sq ft"],
                ["Lot Size", "1.2 acres"],
                ["Year Built", "2018"],
                ["Garage", "3-car"]
              ].map(([label, value]) => (
                <div key={label} className="text-sm">
                  <p className="text-muted">{label}</p>
                  <p className="font-semibold text-ink">{value}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="text-lg font-semibold">Location</h3>
            <div className="mt-4 h-56 rounded-lg bg-gradient-to-br from-slate-200 to-slate-300" />
          </Card>
        </div>

        <Card className="p-6">
          <p className="text-sm text-muted">$12,500,000</p>
          <h2 className="mt-1 text-2xl font-semibold">Luxury Villa in Malibu</h2>
          <p className="mt-2 text-sm text-muted">Malibu, CA · 5 beds · 6 baths</p>
          <div className="mt-6 flex flex-col gap-3">
            <Button>Contact Agent</Button>
            <Button variant="secondary">Save Listing</Button>
          </div>
        </Card>
      </section>
    </div>
  </AppShell>
);

export default ListingDetail;
