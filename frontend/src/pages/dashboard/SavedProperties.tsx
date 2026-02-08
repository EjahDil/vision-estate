import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import StatCard from "../../components/ui/StatCard";
import { buyerSidebar } from "../../data/dashboardNav";
import { buyerNav } from "../../data/topNav";

const SavedProperties = () => (
  <DashboardShell sidebarItems={buyerSidebar} navItems={buyerNav} actionLabel="nav.signIn" actionHref="/login">
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Saved Properties</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <StatCard label="Total Saved" value="12" />
        <StatCard label="Recently Updated" value="2" />
      </div>
      {[1, 2, 3].map((item) => (
        <Card key={item} className="p-6 grid gap-6 md:grid-cols-[2fr_1fr]">
          <div>
            <p className="text-sm text-primary">$5,500,000</p>
            <h3 className="text-lg font-semibold">Luxury Estate in Beverly Hills</h3>
            <p className="text-sm text-muted">123 Elm Street, Beverly Hills, CA 90210</p>
            <Button className="mt-4" variant="secondary" size="sm">View Details</Button>
          </div>
          <div
            className="h-32 rounded-xl bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80)"
            }}
          />
        </Card>
      ))}
    </div>
  </DashboardShell>
);

export default SavedProperties;
