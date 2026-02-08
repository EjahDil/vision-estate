import AppShell from "../../components/layout/AppShell";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";

const MapSearch = () => (
  <AppShell>
    <section className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col gap-4">
          <Input placeholder="Search for properties" />
          <div className="h-72 rounded-xl bg-gradient-to-br from-emerald-100 via-emerald-200 to-emerald-300" />
        </div>
      </Card>
      <div className="flex items-center justify-between">
        <Button variant="secondary">Return to Grid</Button>
        <span className="text-xs text-muted">Use arrow keys to navigate</span>
      </div>
      <Card className="overflow-hidden">
        <div
          className="h-48 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80)"
          }}
        />
        <div className="p-4">
          <p className="text-sm font-semibold">Luxury Villa in Malibu</p>
          <p className="text-xs text-muted">5 beds · 6 baths · 8,000 sq ft</p>
          <Button className="mt-4" size="sm">
            View Details
          </Button>
        </div>
      </Card>
    </section>
  </AppShell>
);

export default MapSearch;
