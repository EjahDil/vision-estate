import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";

const AgentPerformance = () => (
  <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold">Agent Performance Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total Views" value="1,234" accent="+5%" />
        <StatCard label="Active Leads" value="56" accent="-2%" />
        <StatCard label="Conversion Rate" value="12.5%" accent="+1.3%" />
      </div>
      <Card className="p-6">
        <h3 className="text-sm font-semibold">Recent Inquiries</h3>
        <table className="mt-4 w-full text-left text-sm">
          <thead className="text-muted">
            <tr>
              <th className="py-2">Buyer Name</th>
              <th className="py-2">Property Interest</th>
              <th className="py-2">Inquiry Date</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {["Ethan Carter", "Olivia Bennett", "Noah Thompson"].map((buyer) => (
              <tr key={buyer} className="border-t border-border/70">
                <td className="py-3">{buyer}</td>
                <td className="py-3">Luxury Villa in Malibu</td>
                <td className="py-3">2023-11-15</td>
                <td className="py-3">New</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  </DashboardShell>
);

export default AgentPerformance;
