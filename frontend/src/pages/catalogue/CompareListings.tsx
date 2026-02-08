import AppShell from "../../components/layout/AppShell";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import SectionHeader from "../../components/sections/SectionHeader";

const CompareListings = () => (
  <AppShell>
    <SectionHeader title="Compare Listings" subtitle="Side-by-side feature analysis" />
    <Card className="overflow-hidden">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface">
          <tr className="text-muted">
            <th className="px-4 py-3">Property</th>
            <th className="px-4 py-3">Price</th>
            <th className="px-4 py-3">Location</th>
            <th className="px-4 py-3">Bedrooms</th>
            <th className="px-4 py-3">Year Built</th>
            <th className="px-4 py-3">Key Features</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3].map((row) => (
            <tr key={row} className="border-t border-border/70">
              <td className="px-4 py-4 font-semibold">Villa Serenity</td>
              <td className="px-4 py-4">$2,500,000</td>
              <td className="px-4 py-4 text-primary">Beverly Hills, CA</td>
              <td className="px-4 py-4">5 Beds / 6 Baths</td>
              <td className="px-4 py-4">2018</td>
              <td className="px-4 py-4">Infinity Pool, Smart Home</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
    <div className="flex flex-wrap gap-4">
      <Button>Inquire Now</Button>
      <Button variant="secondary">Inquire Now</Button>
      <Button variant="outline">Inquire Now</Button>
    </div>
  </AppShell>
);

export default CompareListings;
